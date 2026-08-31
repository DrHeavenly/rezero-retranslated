#!/usr/bin/env python3
"""Trace a flat-colour reference image into SVG paths.

    python3 trace_art.py <image> [--colour RRGGBB] [--tol 90] [--epsilon 0.6]
                                 [--min-area 40] [--size 100]

Written because hand-authoring path coordinates and eyeballing the result is a
bad way to reproduce a specific shape: it can judge whether a figure is
balanced, but not whether it *matches*. This measures the reference instead.

Only useful for flat, high-contrast art — emblems, marks, logos. It is not an
illustrator: gradients, soft edges and photographs will trace into noise.

Pipeline: sharp decodes the image to raw RGBA (no Python image library is
installed here, but `sharp` ships with the site's dependencies) → numpy builds a
mask of pixels near the target colour → each connected region's boundary is
walked → Ramer–Douglas–Peucker drops redundant points → the result is emitted as
`<path>` data normalised to a square viewBox.

Holes are emitted as extra subpaths in the same `d`, so `fill-rule="evenodd"`
renders them as holes.
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
import tempfile
from collections import deque

import numpy as np

# --- decode -----------------------------------------------------------------


def decode(path: str) -> np.ndarray:
    """-> H×W×4 uint8, by shelling out to sharp."""
    out = tempfile.mktemp(suffix=".bin")
    script = f"""
    const sharp = require({json.dumps(os.path.join(os.getcwd(), "node_modules", "sharp"))});
    sharp({json.dumps(path)}).ensureAlpha().raw().toBuffer({{ resolveWithObject: true }})
      .then(({{ data, info }}) => {{
        require("fs").writeFileSync({json.dumps(out)}, data);
        process.stdout.write(JSON.stringify({{ w: info.width, h: info.height }}));
      }})
      .catch((e) => {{ console.error(String(e)); process.exit(1); }});
    """
    res = subprocess.run(
        ["node", "-e", script], capture_output=True, text=True, cwd=os.getcwd()
    )
    if res.returncode != 0:
        sys.exit(f"decode failed: {res.stderr.strip()}")
    meta = json.loads(res.stdout)
    buf = np.fromfile(out, dtype=np.uint8)
    os.unlink(out)
    return buf.reshape(meta["h"], meta["w"], 4)


# --- mask -------------------------------------------------------------------


def dominant_ink(rgba: np.ndarray) -> tuple[int, int, int]:
    """The most common strongly-saturated colour — usually the mark itself."""
    rgb = rgba[..., :3].reshape(-1, 3).astype(int)
    alpha = rgba[..., 3].reshape(-1)
    mx, mn = rgb.max(axis=1), rgb.min(axis=1)
    keep = (alpha > 128) & ((mx - mn) > 40) & (mx > 60)
    if not keep.any():
        keep = alpha > 128
    q = (rgb[keep] // 24) * 24
    vals, counts = np.unique(q, axis=0, return_counts=True)
    return tuple(int(v) for v in vals[counts.argmax()])


def mask_for(rgba: np.ndarray, colour: tuple[int, int, int], tol: int) -> np.ndarray:
    rgb = rgba[..., :3].astype(int)
    dist = np.sqrt(((rgb - np.array(colour)) ** 2).sum(axis=2))
    return (dist < tol) & (rgba[..., 3] > 128)


# --- regions and boundaries -------------------------------------------------


def components(mask: np.ndarray, min_area: int) -> list[np.ndarray]:
    """Connected regions of True, 4-connected, as individual boolean masks."""
    h, w = mask.shape
    seen = np.zeros_like(mask, dtype=bool)
    out = []
    for y in range(h):
        for x in range(w):
            if not mask[y, x] or seen[y, x]:
                continue
            comp = np.zeros_like(mask, dtype=bool)
            q = deque([(y, x)])
            seen[y, x] = True
            n = 0
            while q:
                cy, cx = q.popleft()
                comp[cy, cx] = True
                n += 1
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    ny, nx = cy + dy, cx + dx
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        q.append((ny, nx))
            if n >= min_area:
                out.append(comp)
    return out


def boundary(region: np.ndarray, start: tuple[int, int]) -> list[tuple[int, int]]:
    """Moore-neighbourhood boundary walk from `start`, clockwise."""
    h, w = region.shape
    nbr = [(-1, 0), (-1, 1), (0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1)]

    def solid(p):
        y, x = p
        return 0 <= y < h and 0 <= x < w and region[y, x]

    contour = [start]
    cur, back = start, 6
    for _ in range(4 * region.size):
        found = False
        for k in range(8):
            d = (back + 1 + k) % 8
            cand = (cur[0] + nbr[d][0], cur[1] + nbr[d][1])
            if solid(cand):
                back = (d + 5) % 8
                cur = cand
                found = True
                break
        if not found:
            break
        if cur == start and len(contour) > 2:
            break
        contour.append(cur)
    return contour


def holes(region: np.ndarray, min_area: int) -> list[np.ndarray]:
    """Background pockets fully enclosed by the region."""
    h, w = region.shape
    bg = ~region
    seen = np.zeros_like(bg, dtype=bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if bg[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if bg[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((y, x))
    while q:  # flood the outside
        cy, cx = q.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = cy + dy, cx + dx
            if 0 <= ny < h and 0 <= nx < w and bg[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True
                q.append((ny, nx))
    enclosed = bg & ~seen
    return components(enclosed, min_area)


# --- simplify and emit ------------------------------------------------------


def rdp(points: list[tuple[float, float]], eps: float) -> list[tuple[float, float]]:
    """Ramer–Douglas–Peucker. Iterative: a boundary walk can run to thousands of
    points, which is deep enough to exhaust the recursion limit."""
    n = len(points)
    if n < 3:
        return points
    pts = np.asarray(points, dtype=float)
    keep = np.zeros(n, dtype=bool)
    keep[0] = keep[-1] = True

    stack = [(0, n - 1)]
    while stack:
        lo, hi = stack.pop()
        if hi <= lo + 1:
            continue
        a, b = pts[lo], pts[hi]
        ab = b - a
        seg = pts[lo + 1 : hi] - a
        length = float(np.hypot(*ab))
        if length == 0:
            dist = np.hypot(seg[:, 0], seg[:, 1])
        else:
            # 2-D cross product; numpy 2 removed np.cross for 2-vectors.
            dist = np.abs(ab[0] * seg[:, 1] - ab[1] * seg[:, 0]) / length
        if dist.size == 0:
            continue
        i = int(dist.argmax())
        if dist[i] > eps:
            idx = lo + 1 + i
            keep[idx] = True
            stack.append((lo, idx))
            stack.append((idx, hi))

    return [tuple(p) for p in pts[keep]]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("image")
    ap.add_argument("--colour", help="RRGGBB of the mark; default: auto-detect")
    ap.add_argument("--tol", type=int, default=90, help="colour distance tolerance")
    ap.add_argument("--epsilon", type=float, default=0.6, help="simplify strength")
    ap.add_argument("--min-area", type=int, default=40, help="ignore blobs smaller than this")
    ap.add_argument("--size", type=float, default=100.0, help="output viewBox size")
    args = ap.parse_args()

    rgba = decode(args.image)
    colour = (
        tuple(int(args.colour[i : i + 2], 16) for i in (0, 2, 4))
        if args.colour
        else dominant_ink(rgba)
    )
    mask = mask_for(rgba, colour, args.tol)
    if not mask.any():
        sys.exit("no pixels matched that colour; raise --tol or set --colour")

    ys, xs = np.nonzero(mask)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    crop = mask[y0 : y1 + 1, x0 : x1 + 1]
    ch, cw = crop.shape
    scale = args.size / max(ch, cw)
    ox, oy = (args.size - cw * scale) / 2, (args.size - ch * scale) / 2

    def emit(contour):
        pts = [(x * scale + ox, y * scale + oy) for y, x in contour]
        pts = rdp(pts, args.epsilon)
        if len(pts) < 3:
            return ""
        head = f"M{pts[0][0]:.2f} {pts[0][1]:.2f}"
        rest = "".join(f"L{x:.2f} {y:.2f}" for x, y in pts[1:])
        return head + rest + "Z"

    subpaths = []
    for region in components(crop, args.min_area):
        ry, rx = np.nonzero(region)
        d = emit(boundary(region, (ry.min(), rx[ry == ry.min()].min())))
        if d:
            subpaths.append(d)
        for hole in holes(region, args.min_area):
            hy, hx = np.nonzero(hole)
            hd = emit(boundary(hole, (hy.min(), hx[hy == hy.min()].min())))
            if hd:
                subpaths.append(hd)

    print(f"<!-- traced from {os.path.basename(args.image)}; "
          f"ink #{'%02x%02x%02x' % colour}; {len(subpaths)} subpath(s) -->")
    print(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '
          f'{args.size:g} {args.size:g}">')
    print(f'  <path fill-rule="evenodd" fill="#{"%02x%02x%02x" % colour}" '
          f'd="{"".join(subpaths)}"/>')
    print("</svg>")


if __name__ == "__main__":
    main()
