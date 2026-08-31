#!/usr/bin/env python3
"""
Fetch the ORIGINAL JAPANESE Re:Zero raws from Syosetu (小説家になろう) into raws_jp/.

This is the source-of-truth scraper for the current pipeline (AGENTS.md v2.0): chapters are
translated from these files and then rendered. It replaces scrape_wct_chapters.py, which
pulled Witch Cult Translations' English and now only feeds the retired legacy_wct/ material.

Everything lives under one ncode, n2267be. Episode numbers are NOT chapter numbers and no
offset is constant -- リゼロＥＸ episodes, 幕間 interludes and 番外編 side stories are
interleaved throughout -- so every classification is read from the SUBTITLE, never computed.
The live table of contents is the source of truth; it is cached to raws_jp/.episode_index.tsv
so repeat runs cost no requests (--index refreshes it).

Four kinds of content, split by what the subtitle looks like:

  Chapters     "第六章５５　『雪解けを待つあなた』" -> raws_jp/arc_6/arc06_ch055_jp.md
               Arcs 1-10. A handful of chapters are published as parallel-perspective
               variants sharing one number -- 第四章１２３Ａ/Ｂ, 第七章５４Ｂ.. -- and the
               A/B suffix is part of the identity, so it is kept: arc04_ch123a_jp.md.

  Arc extras   幕間 (interlude), 断章, 蛇足, 終幕, 番外編 carrying an arc prefix, plus the
               プロローグ. These are NOT numbered chapters and may never be rendered, so
               they are kept apart in raws_jp/arc_N/extras/ rather than mixed in with the
               chapter files: arc03_ext01_makuai_jp.md. The number is that extra's position
               within its arc; READING_ORDER.md records where each one actually falls.

  IF stories   the sin-IF routes -> raws_jp/if/if_<name>_jp.md
               Most are リゼロＥＸ episodes titled 『ゼロカラ◯◯イセカイセイカツ』, but two
               are not and are pinned by episode number in IF_EP_OVERRIDES: the Sloth IF is
               第三章断章 『ナツキ・レム』 (ep 163) and the Lust IF is リゼロＥＸ 『胡蝶之夢』
               (ep 269). They are NOT in the 外典 work (n9525ii), which holds unrelated EX
               shorts. IF_NAMES maps the confirmed routes onto this project's names; anything
               unmapped keeps its romanized Japanese slug.

  Side stories 番外編 / 特別編 / 学園リゼロ！ / 『アイリスと茨の王』 with no arc prefix, i.e.
               standalone shorts that sit outside the arc numbering -> raws_jp/side_stories/
               side_ep075_jp.md, named by episode so they keep publication order.

Output is clean: first line is the Japanese subtitle, then the body, one paragraph per block.
No "# My Book / ## Chapter One" envelope -- that was a QuickDraft artifact of the old manual
route (DL-0001) and there is no reason to reproduce it here.

Ruby is preserved as 漢字《よみ》 rather than discarded: in this series the reading is often
load-bearing, and the translator needs it.

Some episodes exist in the index but have had their body deleted at source (ep 269, the Lust
IF, is an April Fools' entry the author emptied out). Those are reported as "gone" and no
stub file is written.

For personal / project use only. Standard library only (Python 3.8+), no pip needed.

Run:  python3 scrape_syosetu_raws.py               # everything missing, all arcs + IF + extras
      python3 scrape_syosetu_raws.py 6             # all of Arc 6 (chapters only)
      python3 scrape_syosetu_raws.py 6:56-90       # Arc 6 chapters 56-90
      python3 scrape_syosetu_raws.py 4:123 7:54    # single chapters, including their A/B parts
      python3 scrape_syosetu_raws.py if            # only the IF stories
      python3 scrape_syosetu_raws.py extras side   # only arc extras / only side stories
      python3 scrape_syosetu_raws.py --list        # print the whole map, fetch nothing
      python3 scrape_syosetu_raws.py --index       # refetch the TOC before doing anything
      python3 scrape_syosetu_raws.py --force 6:56  # refetch even if the file exists
"""

import html
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.request

NCODE = "n2267be"
BASE = f"https://ncode.syosetu.com/{NCODE}"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))  # repo root; this lives in tools/scrape/
RAWS = os.path.join(ROOT, "raws_jp")
IF_DIR = os.path.join(RAWS, "if")
SIDE_DIR = os.path.join(RAWS, "side_stories")
INDEX_CACHE = os.path.join(RAWS, ".episode_index.tsv")
ORDER_FILE = os.path.join(RAWS, "READING_ORDER.md")

# Bare numeric args used to mean "Arc 6 chapter N" back when this script only knew Arc 6.
# Kept so the invocations documented in AGENTS.md still work.
DEFAULT_ARC = 6

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
# Syosetu answers a request with no Accept header with a bogus 404 -- not a 403, not a 429 --
# so every header below is load-bearing. Dropping Accept makes the whole site look deleted.
HEADERS = {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "ja,en;q=0.8",
    "Connection": "keep-alive",
}
REQUEST_DELAY = 2.5   # be polite; Syosetu throttles aggressive clients
MAX_TOC_PAGES = 40
RETRIES = 5
# Syosetu answers a throttled request with a bogus 404/403 rather than a 429, so those are
# retried with a long exponential backoff instead of being trusted as "page does not exist".
BACKOFF_BASE = 5.0
RETRY_STATUS = {403, 404, 429, 500, 502, 503, 504}

# ------------------------------------------------------------------- classification
# Arc prefixes are kanji numerals: 第一章 .. 第十章. Arcs 1-10 are what exists so far.
KANJI_ARC = {"一": 1, "二": 2, "三": 3, "四": 4, "五": 5,
             "六": 6, "七": 7, "八": 8, "九": 9, "十": 10}

# Non-chapter episodes that still belong to an arc. Order here is only for readable slugs.
EXTRA_KINDS = {"幕間": "makuai", "断章": "danshou", "蛇足": "dasoku",
               "終幕": "shuumaku", "番外編": "bangaihen"}

# リゼロＥＸ 『ゼロカラ◯◯イセカイセイカツ』 -> this project's route filename.
# All four routes the project already had in English were identified by matching the Japanese
# opening lines against those English raws -- each is an unambiguous sentence-for-sentence hit:
#   カサネル  ep 427  Greed IF     夢、夢を見ていた。薄らがない夢を、繰り返される夢を…
#   アヤマツ  ep 434  Pride IF     意識を支配したのは…激しい『熱』
#   オボレル  ep 443  Wrath IF     ――憎悪に満ちた声を聞いた。
#   ツギハグ  ep 473  Gluttony IF  ツギハギ、ツギハギ、形作っていく。
# アザムク (719) and ササゲル (771) have no English counterpart in this project; they keep
# their romanized Japanese slug until someone decides what to call them.
IF_NAMES = {
    "カサネル": "greed",
    "アヤマツ": "pride",
    "オボレル": "wrath",
    "ツギハグ": "gluttony",
}

KATA_ROMAJI = {
    "カサネル": "kasaneru", "アヤマツ": "ayamatsu", "オボレル": "oboreru",
    "ツギハグ": "tsugihagu", "アザムク": "azamuku", "ササゲル": "sasageru",
    "ミマガウ": "mimagau",
}

# Two IF routes are not published as 『ゼロカラ◯◯イセカイセイカツ』 and cannot be matched by
# pattern, so they are pinned by episode number:
#   ep 163  第三章断章 『ナツキ・レム』  the Sloth IF, a.k.a. "Rem IF" -- filed under the arc 3
#           prefix in the index, but it is an IF route, not an arc 3 extra.
#   ep 269  リゼロＥＸ 『胡蝶之夢』      the Lust IF, a.k.a. "Butterfly Dream". NOTE: the body
#           of this episode was DELETED at source. The author's afterword on the now-empty
#           page says the April Fools' entry was emptied rather than removed outright
#           ("作品の削除はサイトに負担をかける行いなので、本文だけ消えました"). The scrape
#           will report it as gone until it reappears; there is no raw to translate from.
IF_EP_OVERRIDES = {163: "sloth", 269: "lust"}

# Episodes still listed in the index whose story text the author has removed. What the page
# serves in place of the story is NOT a shorter version of it -- ep 269 now carries a short
# framing monologue in Echidna's voice, wrapped in a preface reading 「エイプリルフール企画
# 番外編跡地」 ("the former site of the April Fools' bonus chapter") and an afterword reading
# 「作品の削除はサイトに負担をかける行いなので、本文だけ消えました。まさに夢のように」.
# Writing that out as `if_lust_jp.md` would put a file where the pipeline expects a raw and
# invite a render of 900 characters of author's note as if it were the Lust IF. So these are
# refused outright: no file, reported as "gone". Drop an episode from this set if the text
# ever comes back.
DELETED_AT_SOURCE = {269}


# --------------------------------------------------------------------------- fetch

def fetch(url: str) -> str:
    last = None
    for attempt in range(RETRIES):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=30) as resp:
                charset = resp.headers.get_content_charset() or "utf-8"
                return resp.read().decode(charset, errors="replace")
        except urllib.error.HTTPError as exc:
            last = exc
            if exc.code not in RETRY_STATUS or attempt == RETRIES - 1:
                raise
            wait = BACKOFF_BASE * (2 ** attempt)
            print(f"        HTTP {exc.code} (likely throttled) -- waiting {wait:.0f}s")
            time.sleep(wait)
        except (urllib.error.URLError, OSError) as exc:
            last = exc
            if attempt == RETRIES - 1:
                raise
            time.sleep(BACKOFF_BASE * (2 ** attempt))
    raise last


def to_ascii_digits(s: str) -> str:
    """Subtitles use full-width digits (第六章５５); normalize for matching."""
    return unicodedata.normalize("NFKC", s)


# ----------------------------------------------------------------------- the index

EP_LINK_RE = re.compile(
    r'<a[^>]+href="/' + NCODE + r'/(\d+)/"[^>]*class="[^"]*p-eplist__subtitle[^"]*"[^>]*>(.*?)</a>',
    re.S | re.I,
)
# Older/alternate markup, kept as a fallback if the site's classes change again.
EP_LINK_FALLBACK = re.compile(
    r'<a[^>]+href="/' + NCODE + r'/(\d+)/"[^>]*>(.*?)</a>', re.S | re.I,
)


def strip_tags(fragment: str) -> str:
    return html.unescape(re.sub(r"<[^>]+>", "", fragment)).strip()


def collect_episodes() -> dict:
    """{episode_number: subtitle} for the whole work, walking the paginated index."""
    episodes = {}
    for page in range(1, MAX_TOC_PAGES + 1):
        url = f"{BASE}/?p={page}"
        try:
            page_html = fetch(url)
        except urllib.error.HTTPError as exc:
            # Past the last index page Syosetu 404s rather than repeating the final page.
            # Only trust that as "the end" once we already have episodes in hand.
            if exc.code == 404 and episodes:
                break
            raise
        found = EP_LINK_RE.findall(page_html) or EP_LINK_FALLBACK.findall(page_html)
        new = 0
        for num, label in found:
            num = int(num)
            if num not in episodes:
                episodes[num] = strip_tags(label)
                new += 1
        if not new:
            break
        time.sleep(REQUEST_DELAY)
    return episodes


def if_slug(key: str, ep: int) -> str:
    return IF_NAMES.get(key) or KATA_ROMAJI.get(key) or f"ex{ep}"


def load_index(refresh: bool) -> dict:
    """{episode: subtitle} for the whole work, from the cache unless told to refresh."""
    if not refresh and os.path.exists(INDEX_CACHE):
        episodes = {}
        with open(INDEX_CACHE, encoding="utf-8") as fh:
            for line in fh:
                ep, _, subtitle = line.rstrip("\n").partition("\t")
                if ep.isdigit():
                    episodes[int(ep)] = subtitle
        if episodes:
            print(f"Episode index: {len(episodes)} episodes from cache "
                  f"({os.path.relpath(INDEX_CACHE, ROOT)}; --index to refresh)")
            return episodes

    print(f"Reading the live index for {NCODE} ...")
    episodes = collect_episodes()
    if episodes:
        os.makedirs(os.path.dirname(INDEX_CACHE), exist_ok=True)
        with open(INDEX_CACHE, "w", encoding="utf-8") as fh:
            for ep in sorted(episodes):
                fh.write(f"{ep}\t{episodes[ep]}\n")
        print(f"Episode index: {len(episodes)} episodes (cached)")
    return episodes


# 第四章１２３Ａ -- an optional trailing A/B marks a parallel-perspective variant of one
# chapter number. Full-width Ａ/Ｂ normalize to ASCII via to_ascii_digits (NFKC).
CH_RE = re.compile(r"^第([一二三四五六七八九十])章(\d+)([A-Za-z]?)")
EXTRA_RE = re.compile(r"^第([一二三四五六七八九十])章(" + "|".join(EXTRA_KINDS) + r")")
IF_RE = re.compile(r"ゼロカラ(.+?)イセカイセイカツ")


def classify(ep: int, subtitle: str):
    """-> (kind, key) where kind is 'chapter' | 'extra' | 'if' | 'side'.

    Keys: chapter -> (arc, number, suffix); extra -> (arc, kind_slug);
          if -> slug; side -> None. Returns None for anything unrecognized.
    """
    if ep in IF_EP_OVERRIDES:            # pinned routes win over their subtitle prefix
        return "if", IF_EP_OVERRIDES[ep]

    norm = to_ascii_digits(subtitle)

    m = CH_RE.match(norm)
    if m:
        return "chapter", (KANJI_ARC[m.group(1)], int(m.group(2)), m.group(3).lower())

    m = EXTRA_RE.match(norm)
    if m:
        return "extra", (KANJI_ARC[m.group(1)], EXTRA_KINDS[m.group(2)])

    if subtitle.startswith("プロローグ"):
        return "extra", (1, "prologue")

    m = IF_RE.search(subtitle)
    if m:
        return "if", if_slug(m.group(1), ep)

    return "side", None


def build_map(episodes: dict):
    """Split the index into ordered work items.

    -> (chapters, extras, ifs, sides), each {key: (ep, subtitle)}, plus a flat reading
    order. Multi-part IF routes (ミマガウ has two) get _2, _3 ... appended to the slug.
    """
    chapters, extras, ifs, sides = {}, {}, {}, {}
    extra_seq = {}
    if_parts = {}
    order = []

    for ep in sorted(episodes):
        subtitle = episodes[ep]
        kind, key = classify(ep, subtitle)

        if kind == "chapter":
            chapters.setdefault(key, (ep, subtitle))
        elif kind == "extra":
            arc, slug = key
            extra_seq[arc] = extra_seq.get(arc, 0) + 1
            key = (arc, extra_seq[arc], slug)
            extras[key] = (ep, subtitle)
        elif kind == "if":
            if_parts[key] = if_parts.get(key, 0) + 1
            slug = key if if_parts[key] == 1 else f"{key}_{if_parts[key]}"
            ifs[slug] = (ep, subtitle)
            key = slug
        else:
            sides[ep] = (ep, subtitle)
            key = ep

        order.append((ep, kind, key, subtitle))

    return chapters, extras, ifs, sides, order


# ------------------------------------------------------------------------ file paths

def chapter_path(key) -> str:
    arc, num, suffix = key
    return os.path.join(RAWS, f"arc_{arc}", f"arc{arc:02d}_ch{num:03d}{suffix}_jp.md")


def extra_path(key) -> str:
    arc, seq, slug = key
    return os.path.join(RAWS, f"arc_{arc}", "extras", f"arc{arc:02d}_ext{seq:02d}_{slug}_jp.md")


def if_path(slug: str) -> str:
    return os.path.join(IF_DIR, f"if_{slug}_jp.md")


def side_path(ep: int) -> str:
    return os.path.join(SIDE_DIR, f"side_ep{ep:03d}_jp.md")


def write_reading_order(order) -> None:
    """A single flat map of publication order -> file, so the extras' position isn't lost."""
    lines = [
        "# Reading order (Japanese raws)",
        "",
        "Generated by `scrape_syosetu_raws.py`. Publication order on Syosetu, which is the",
        "intended reading order. Extras (幕間, 断章, 蛇足, 終幕, プロローグ) are **not**",
        "numbered chapters and live in `arc_N/extras/`; this table is where their position",
        "relative to the chapters is recorded.",
        "",
        "| Ep | Kind | File | Japanese subtitle |",
        "| --- | --- | --- | --- |",
    ]
    path_for = {"chapter": chapter_path, "extra": extra_path, "if": if_path, "side": side_path}
    for ep, kind, key, subtitle in order:
        rel = os.path.relpath(path_for[kind](key), RAWS)
        lines.append(f"| {ep} | {kind} | `{rel}` | {subtitle} |")
    with open(ORDER_FILE, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")


# --------------------------------------------------------------------- the episode

def ruby_to_text(fragment: str) -> str:
    """<ruby><rb>漢字</rb><rt>よみ</rt></ruby> -> 漢字《よみ》 (readings are kept, not dropped)."""
    def repl(m):
        inner = m.group(1)
        inner = re.sub(r"<rp>.*?</rp>", "", inner, flags=re.S)
        base = "".join(re.findall(r"<rb>(.*?)</rb>", inner, re.S)) or \
            strip_tags(re.sub(r"<rt>.*?</rt>", "", inner, flags=re.S))
        reading = "".join(re.findall(r"<rt>(.*?)</rt>", inner, re.S))
        base, reading = strip_tags(base), strip_tags(reading)
        return f"{base}《{reading}》" if base and reading else (base or reading)
    return re.sub(r"<ruby>(.*?)</ruby>", repl, fragment, flags=re.S | re.I)


def main_text_div(page_html: str) -> str:
    """Inner HTML of the body div, excluding the author's preface/afterword blocks."""
    for pattern in (
        r'<div class="[^"]*js-novel-text[^"]*p-novel__text[^"]*"[^>]*>(.*?)</div>',
        r'<div[^>]+id="novel_honbun"[^>]*>(.*?)</div>',
        r'<div class="[^"]*p-novel__text[^"]*"[^>]*>(.*?)</div>',
    ):
        for m in re.finditer(pattern, page_html, re.S | re.I):
            # The class marker is the only reliable signal. An earlier version also rejected
            # any div with "preface" in the preceding 200 chars, which silently dropped the
            # body of every episode whose preface was shorter than that window (eps 269, 616).
            if "--preface" in m.group(0) or "--afterword" in m.group(0):
                continue
            return m.group(1)
    return ""


def extract(page_html: str):
    m = re.search(r'<h1[^>]*class="[^"]*p-novel__title[^"]*"[^>]*>(.*?)</h1>', page_html, re.S | re.I)
    subtitle = strip_tags(m.group(1)) if m else ""

    body_html = main_text_div(page_html)
    if not body_html:
        return subtitle, ""

    body_html = ruby_to_text(body_html)
    body_html = re.sub(r"<br\s*/?>", "\n", body_html, flags=re.I)
    body_html = re.sub(r"</p\s*>", "\n", body_html, flags=re.I)
    text = html.unescape(re.sub(r"<[^>]+>", "", body_html))

    lines = [ln.rstrip() for ln in text.split("\n")]
    paras = [ln for ln in lines if ln.strip()]
    return subtitle, "\n\n".join(paras).strip()


def write(path: str, subtitle: str, body: str) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(f"{subtitle}\n\n{body}\n")


def grab(ep: int, path: str, label: str, force: bool, expect_subtitle=None) -> str:
    """Returns 'done' | 'skip' | 'fail' | 'gone'.

    `expect_subtitle` guards against a stale cached index: if the page we land on is not the
    episode the index promised, refuse to write rather than silently filing the wrong text
    under the right name.
    """
    if ep in DELETED_AT_SOURCE:
        print(f"{label}: ep {ep} -- story text deleted at source, nothing to fetch")
        return "gone"
    if os.path.exists(path) and not force:
        return "skip"
    url = f"{BASE}/{ep}/"
    try:
        print(f"{label}: ep {ep} -> {url}")
        subtitle, body = extract(fetch(url))

        if expect_subtitle is not None and subtitle.strip() != expect_subtitle.strip():
            print(f"        MISMATCH: index says {expect_subtitle!r}, page says {subtitle!r}")
            print("        The cached index is stale -- re-run with --index.")
            return "fail"

        if not body:
            # Not a failure to retry: the episode is in the index but its body is gone
            # at source (see IF_EP_OVERRIDES on ep 269).
            print("        body is EMPTY at source -- deleted episode, nothing written")
            time.sleep(REQUEST_DELAY)
            return "gone"
        if len(body) < 500:
            print(f"        ! only {len(body)} chars extracted -- check this one by hand")
        write(path, subtitle, body)
        print(f"        wrote {os.path.relpath(path, ROOT)}  ({len(body):,} chars)  {subtitle}")
        time.sleep(REQUEST_DELAY)
        return "done"
    except Exception as exc:  # noqa: BLE001
        print(f"        FAILED: {exc}")
        return "fail"


# --------------------------------------------------------------------------- main

SELECTORS = {"if", "extras", "side", "chapters"}


def parse_args(argv):
    """-> (want:dict, list_only, force, refresh_index)

    want maps each selector to True, or for 'chapters' to a set of (arc, num) pairs --
    None meaning "every chapter". An empty want means "everything".
    """
    force = "--force" in argv
    list_only = "--list" in argv
    refresh_index = "--index" in argv
    argv = [a for a in argv if not a.startswith("--")]

    want = {}
    picked = set()

    for a in argv:
        low = a.lower()
        if low in SELECTORS:
            want[low] = want.get(low) or True
            continue

        # arc-qualified forms: "6", "6:56-90", "4:123"; bare numbers/ranges stay Arc 6.
        m = re.fullmatch(r"(?:(\d+):)?(\d+)(?:-(\d+))?", low)
        if not m:
            print(f"! ignoring unrecognized argument {a!r}")
            continue
        arc, first, last = m.group(1), int(m.group(2)), m.group(3)
        if arc is None and last is None and 1 <= first <= 10:
            picked.add((first, None))            # a lone small number is a whole arc
            continue
        arc = int(arc) if arc is not None else DEFAULT_ARC
        for n in range(first, int(last) + 1 if last else first + 1):
            picked.add((arc, n))

    if picked:
        want["chapters"] = picked
    if not want:
        want = {"chapters": None, "extras": True, "if": True, "side": True}
    elif "chapters" in want and want["chapters"] is True:
        want["chapters"] = None
    return want, list_only, force, refresh_index


def wanted_chapter(key, picked) -> bool:
    if picked is None:
        return True
    arc, num, _suffix = key
    return (arc, num) in picked or (arc, None) in picked


def main():
    want, list_only, force, refresh_index = parse_args(sys.argv[1:])

    episodes = load_index(refresh_index)
    if not episodes:
        print("No episodes found -- Syosetu's index markup may have changed.")
        return 1
    chapters, extras, ifs, sides, order = build_map(episodes)

    by_arc = {}
    for arc, num, _s in chapters:
        by_arc.setdefault(arc, []).append(num)
    print(f"  {len(chapters)} chapters across {len(by_arc)} arcs, {len(extras)} arc extras, "
          f"{len(ifs)} IF stories, {len(sides)} side stories")
    for arc in sorted(by_arc):
        nums = by_arc[arc]
        n_extra = sum(1 for a, _, _ in extras if a == arc)
        print(f"    arc {arc:2}: ch 1-{max(nums)} ({len(nums)} files)"
              + (f" + {n_extra} extras" if n_extra else ""))

    if list_only:
        print()
        for ep, kind, key, subtitle in order:
            path_for = {"chapter": chapter_path, "extra": extra_path,
                        "if": if_path, "side": side_path}
            print(f"  ep {ep:3}  {kind:8} {os.path.relpath(path_for[kind](key), RAWS):44} {subtitle}")
        return 0

    write_reading_order(order)
    print(f"  reading order -> {os.path.relpath(ORDER_FILE, ROOT)}\n")

    tally = {"done": 0, "skip": 0, "fail": 0, "gone": 0}
    gone = []

    def run(ep, path, label, subtitle):
        result = grab(ep, path, label, force, subtitle)
        tally[result] += 1
        if result == "gone":
            gone.append(f"ep {ep}  {subtitle}")

    if "chapters" in want:
        picked = want["chapters"]
        for key in sorted(chapters):
            if not wanted_chapter(key, picked):
                continue
            ep, subtitle = chapters[key]
            arc, num, suffix = key
            run(ep, chapter_path(key), f"arc{arc}/ch{num:03d}{suffix}", subtitle)

    if want.get("extras"):
        for key in sorted(extras):
            ep, subtitle = extras[key]
            run(ep, extra_path(key), f"arc{key[0]}/extra{key[1]:02d}", subtitle)

    if want.get("if"):
        for slug in sorted(ifs):
            ep, subtitle = ifs[slug]
            run(ep, if_path(slug), f"if/{slug}", subtitle)

    if want.get("side"):
        for ep in sorted(sides):
            _, subtitle = sides[ep]
            run(ep, side_path(ep), f"side/ep{ep:03d}", subtitle)

    print(f"\nDone. wrote {tally['done']}, skipped {tally['skip']} (already present), "
          f"failed {tally['fail']}, deleted at source {tally['gone']}.")
    for line in gone:
        print(f"  gone: {line}")
    unnamed = sorted(s for s in ifs if s.split("_")[0] not in IF_NAMES.values()
                     and s.split("_")[0] not in IF_EP_OVERRIDES.values())
    if unnamed:
        print(f"Note: {', '.join(unnamed)} are IF stories with no English render in this project;")
        print("      they keep their romanized Japanese slug until they are named.")
    return 1 if tally["fail"] else 0


if __name__ == "__main__":
    sys.exit(main())
