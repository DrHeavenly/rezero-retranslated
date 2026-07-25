#!/usr/bin/env python3
"""
Fetch the ORIGINAL JAPANESE Re:Zero raws from Syosetu (小説家になろう) into raws_jp/.

This is the source-of-truth scraper for the current pipeline (CLAUDE.md v2.0): chapters are
translated from these files and then rendered. It replaces scrape_wct_chapters.py, which
pulled Witch Cult Translations' English and now only feeds the retired legacy_wct/ material.

Two kinds of content, both under ncode n2267be:

  Main story   subtitles read "第六章５５　『雪解けを待つあなた』" -> raws_jp/arc_6/arc06_ch055_jp.md
               Episode numbers are NOT chapter numbers and the offset is not constant --
               リゼロＥＸ side stories are interleaved (eps 427, 434, 443, 473, 486 sit
               inside the Arc 6 run), so chapter numbers are always read from the SUBTITLE,
               never computed. Arc 6 ch 1 is ep 403; ch 90 is ep 497.

  IF stories   the sin-IF routes are published as リゼロＥＸ episodes titled
               『ゼロカラ◯◯イセカイセイカツ』 -> raws_jp/if/<name>_jp.md
               They are NOT in the 外典 work (n9525ii), which holds unrelated EX shorts.
               IF_NAMES below maps the confirmed ones onto this project's route names;
               anything unmapped is written under its romanized Japanese slug.

Output is clean: first line is the Japanese subtitle, then the body, one paragraph per block.
No "# My Book / ## Chapter One" envelope -- that was a QuickDraft artifact of the old manual
route (DL-0001) and there is no reason to reproduce it here.

Ruby is preserved as 漢字《よみ》 rather than discarded: in this series the reading is often
load-bearing, and the translator needs it.

For personal / project use only. Standard library only (Python 3.8+), no pip needed.

Run:  python3 scrape_syosetu_raws.py              # every missing Arc 6 chapter + every IF story
      python3 scrape_syosetu_raws.py 56 57 58     # only these Arc 6 chapter numbers
      python3 scrape_syosetu_raws.py 56-90        # an inclusive range
      python3 scrape_syosetu_raws.py if           # only the IF stories
      python3 scrape_syosetu_raws.py --list       # print the episode map, fetch nothing
      python3 scrape_syosetu_raws.py --force 56   # refetch even if the file exists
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
ARC = 6
ROOT = os.path.dirname(os.path.abspath(__file__))
CH_DIR = os.path.join(ROOT, "raws_jp", f"arc_{ARC}")
IF_DIR = os.path.join(ROOT, "raws_jp", "if")

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
REQUEST_DELAY = 2.5   # be polite; Syosetu throttles aggressive clients
MAX_TOC_PAGES = 40
RETRIES = 5
# Syosetu answers a throttled request with a bogus 404/403 rather than a 429, so those are
# retried with a long exponential backoff instead of being trusted as "page does not exist".
BACKOFF_BASE = 5.0
RETRY_STATUS = {403, 404, 429, 500, 502, 503, 504}

# Arc 6 is 90 chapters; the scraper is scoped to that arc's subtitle prefix.
ARC_PREFIX = "第六章"

# ---------------------------------------------------------------- baked episode map
# Syosetu answers bursts with a bogus 404, and the paginated index costs 8 extra requests
# before any content is fetched -- the most throttle-prone part of the run. So the verified
# Arc 6 mapping is baked in and the live index is only a cross-check (--index forces it).
# Arc 6 runs from ep 403 (ch 1) to ep 497 (ch 90); the five リゼロＥＸ episodes interleaved
# in that range are skipped, which leaves exactly 90 chapters.
ARC6_FIRST_EP, ARC6_LAST_EP = 403, 497
ARC6_EX_EPS = {427, 434, 443, 473, 486}

# The sin-IF routes, published as リゼロＥＸ 『ゼロカラ◯◯イセカイセイカツ』.
# (486 is 『学園リゼロ！　３時間目！』, a school-setting parody, not an IF -- excluded.)
IF_EPISODES = {427: "カサネル", 434: "アヤマツ", 443: "オボレル",
               473: "ツギハグ", 719: "アザムク", 771: "ササゲル"}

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
}


# --------------------------------------------------------------------------- fetch

def fetch(url: str) -> str:
    last = None
    for attempt in range(RETRIES):
        try:
            req = urllib.request.Request(url, headers={
                "User-Agent": UA,
                "Accept-Language": "ja,en;q=0.8",
            })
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
        page_html = fetch(url)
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


def build_map(episodes: dict):
    """Split a fetched index into {arc6_chapter: ep} and {if_slug: (ep, subtitle)}."""
    chapters, ifs = {}, {}
    ch_re = re.compile(re.escape(ARC_PREFIX) + r"(\d+)")
    if_re = re.compile(r"ゼロカラ(.+?)イセカイセイカツ")

    for ep, subtitle in episodes.items():
        norm = to_ascii_digits(subtitle)
        m = ch_re.search(norm)
        if m and "幕間" not in subtitle:
            chapters.setdefault(int(m.group(1)), ep)
            continue
        m = if_re.search(subtitle)
        if m:
            ifs.setdefault(if_slug(m.group(1), ep), (ep, subtitle))
    return chapters, ifs


def baked_map():
    """The verified mapping, no network required. Subtitles are checked at fetch time."""
    eps = [e for e in range(ARC6_FIRST_EP, ARC6_LAST_EP + 1) if e not in ARC6_EX_EPS]
    chapters = {n: ep for n, ep in enumerate(eps, start=1)}
    ifs = {if_slug(k, ep): (ep, f"リゼロＥＸ　『ゼロカラ{k}イセカイセイカツ』")
           for ep, k in IF_EPISODES.items()}
    return chapters, ifs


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
            head = page_html[max(0, m.start() - 200):m.start()]
            if "preface" in head or "afterword" in head:
                continue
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


def grab(ep: int, path: str, label: str, force: bool, expect_ch=None) -> str:
    """Returns 'done' | 'skip' | 'fail'.

    `expect_ch` guards the baked map: if the fetched subtitle is not the chapter we asked
    for, the author has inserted an episode and the offsets have shifted. Refuse to write
    rather than silently filing the wrong chapter under the right name.
    """
    if os.path.exists(path) and not force:
        return "skip"
    url = f"{BASE}/{ep}/"
    try:
        print(f"{label}: ep {ep} -> {url}")
        subtitle, body = extract(fetch(url))

        if expect_ch is not None:
            m = re.search(re.escape(ARC_PREFIX) + r"(\d+)", to_ascii_digits(subtitle))
            if not m or int(m.group(1)) != expect_ch:
                print(f"        MISMATCH: expected {ARC_PREFIX}{expect_ch}, got {subtitle!r}")
                print(f"        Episode numbering has shifted -- re-run with --index.")
                return "fail"

        if len(body) < 500:
            print(f"        ! only {len(body)} chars extracted -- check this one by hand")
            if not body:
                return "fail"
        write(path, subtitle, body)
        print(f"        wrote {os.path.relpath(path, ROOT)}  ({len(body):,} chars)  {subtitle}")
        time.sleep(REQUEST_DELAY)
        return "done"
    except Exception as exc:  # noqa: BLE001
        print(f"        FAILED: {exc}")
        return "fail"


# --------------------------------------------------------------------------- main

def parse_args(argv):
    """-> (want_chapters:set|None, want_ifs:bool, list_only:bool, force:bool, use_index:bool)"""
    force = "--force" in argv
    list_only = "--list" in argv
    use_index = "--index" in argv
    argv = [a for a in argv if not a.startswith("--")]

    only_if = any(a.lower() == "if" for a in argv)
    argv = [a for a in argv if a.lower() != "if"]

    nums = set()
    for a in argv:
        m = re.fullmatch(r"(\d+)-(\d+)", a)
        if m:
            nums.update(range(int(m.group(1)), int(m.group(2)) + 1))
        elif a.isdigit():
            nums.add(int(a))

    if only_if and not nums:
        return set(), True, list_only, force, use_index
    if nums:
        return nums, False, list_only, force, use_index
    return None, True, list_only, force, use_index


def main():
    want_ch, want_if, list_only, force, use_index = parse_args(sys.argv[1:])

    verify = True
    if use_index:
        print(f"Reading the live index for {NCODE} ...")
        episodes = collect_episodes()
        if not episodes:
            print("No episodes found -- Syosetu's index markup may have changed.")
            return 1
        chapters, ifs = build_map(episodes)
        verify = False   # the index is authoritative; nothing to cross-check against
        print(f"  {len(episodes)} episodes, {len(chapters)} Arc {ARC} chapters, "
              f"{len(ifs)} IF stories\n")
    else:
        chapters, ifs = baked_map()
        print(f"Using the baked episode map: Arc {ARC} ch1-{max(chapters)} = eps "
              f"{ARC6_FIRST_EP}-{ARC6_LAST_EP} minus {sorted(ARC6_EX_EPS)}, "
              f"{len(ifs)} IF stories.")
        print("  (subtitles are verified per chapter; pass --index to use the live TOC)\n")

    if list_only:
        for n in sorted(chapters):
            print(f"  Arc {ARC} ch{n:03d}  <- ep {chapters[n]}")
        for slug in sorted(ifs):
            ep, sub = ifs[slug]
            print(f"  IF {slug:12} <- ep {ep}   {sub}")
        return 0

    tally = {"done": 0, "skip": 0, "fail": 0}

    todo = sorted(n for n in chapters if want_ch is None or n in want_ch)
    if want_ch:
        missing = sorted(want_ch - set(chapters))
        if missing:
            print(f"! not in the index (Arc {ARC} has {max(chapters)} chapters): "
                  f"{', '.join(map(str, missing))}\n")
    for n in todo:
        path = os.path.join(CH_DIR, f"arc{ARC:02d}_ch{n:03d}_jp.md")
        tally[grab(chapters[n], path, f"ch{n:03d}", force, n if verify else None)] += 1

    if want_if:
        for slug in sorted(ifs):
            ep, _ = ifs[slug]
            path = os.path.join(IF_DIR, f"if_{slug}_jp.md")
            tally[grab(ep, path, f"if/{slug}", force)] += 1

    print(f"\nDone. wrote {tally['done']}, skipped {tally['skip']} (already present), "
          f"failed {tally['fail']}.")
    if tally["fail"]:
        return 1
    unnamed = sorted(s for s in ifs if s not in IF_NAMES.values())
    if unnamed:
        print(f"Note: {', '.join(unnamed)} are IF stories with no English render in this project;")
        print("      they keep their romanized Japanese slug until they are named.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
