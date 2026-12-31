---
name: fetch-raws
description: Fetch Japanese Re:Zero raws from Syosetu into raws_jp/ with tools/scrape/scrape_syosetu_raws.py. Use when the user says "get the new chapters", "fetch arc 8", "the raws are missing", or a translate request names a chapter with no raw on disk.
---

# Fetch raws

`raws_jp/` grows exactly one way. The live Syosetu table of contents is the source of truth,
cached to `raws_jp/.episode_index.tsv`.

```
python3 tools/scrape/scrape_syosetu_raws.py --index --list  # refetch the index and print it; no raws written
python3 tools/scrape/scrape_syosetu_raws.py <selector>      # fetch
```

Run `--index --list` first and read the routing back to the user before fetching anything.
Without `--index` the scraper uses the cached index, which misses chapters published since it was
written.

## Where things land

| Source | Destination |
| --- | --- |
| Numbered chapters | `raws_jp/arc_N/arcNN_chNNN_jp.md` |
| Extras (幕間/断章/蛇足/終幕, Arc 1 プロローグ) | `raws_jp/arc_N/extras/` — **not** numbered chapters |
| IF routes | `raws_jp/if/if_<name>_jp.md` |
| Standalone shorts outside the arc numbering | `raws_jp/side_stories/` |

Parallel-perspective A/B variants (Arc 4 ch 123a/123b, 124b–127b; Arc 7 ch 54b–59b) are their
own chapters and are never collapsed. Lust has no raw and cannot be translated.

## Rules

- **Never modify a fetched raw.** Not to fix typography, not to fix the author's mistakes — a
  translator logs those instead.
- The scraper backs off exponentially. Do not parallelise it or loop it tighter.
- After fetching, `python3 tools/batch_status.py <arc>` shows what is now translatable.
- After fetching, run `node tools/build_sources_index.mjs` to update `data/sources.json` (and commit it with the finals that use the new raws).

## Report

What was fetched, where it landed, what was skipped and why, and the new `tools/batch_status.py`
count. Never quote raw content back to the user.
