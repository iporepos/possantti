"""Turn raw institution logos into monochrome stencils for the home logo wall.

Raw logos (any colours, any background, PNG/JPG/WebP) wait in the git-ignored
folder static/images/ignored/logos-raw/, one file per institution, named by
slug (e.g. bndes.png). For each one this script writes assets/logos/<slug>.png:
a black image whose transparency is the logo's "ink". The site paints that
stencil in the current text colour with a CSS mask, so one file works in light
and dark mode (layouts/partials/logos.html).

How ink is found, per pixel: ink = opacity x max(darkness, saturation), then
stretched between two levels so mid-tones become solid. White or pale
backgrounds and white details inside a logo (letters in a coloured box)
become transparent; dark or saturated colours become ink. The result is
trimmed to the logo's bounds and scaled to a standard height.

Per-logo options live in data/logos.yaml, next to the display name:
    bndes:
      name: "BNDES"
      invert: true      # light artwork on a dark or coloured box (lightness = ink)
      low: 0.15         # ink below this level is dropped (default 0.15)
      high: 0.55        # ink above this level is solid (default 0.55)

Requires Pillow and PyYAML.

Usage, from the repo root:
    python tools/build_logos.py            # every raw logo
    python tools/build_logos.py bndes      # one logo
"""

import sys
from pathlib import Path

import yaml
from PIL import Image, ImageChops, ImageOps

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "static" / "images" / "ignored" / "logos-raw"
OUT = ROOT / "assets" / "logos"
DATA = ROOT / "data" / "logos.yaml"

HEIGHT = 160        # output height in px (displayed much smaller, so it stays crisp)
MAX_WIDTH = 900
PAD = 0.04          # transparent margin around the trimmed logo, as a share of its height


def options():
    if DATA.exists():
        return yaml.safe_load(DATA.read_text(encoding="utf-8")) or {}
    return {}


def ink_mask(img, invert=False, low=0.15, high=0.55):
    img = img.convert("RGBA")
    rgb, alpha = img.convert("RGB"), img.getchannel("A")
    lum = rgb.convert("L")
    if invert:
        # light artwork on a dark or coloured box: lightness is the ink, and
        # saturation is ignored so a strongly coloured box does not count
        ink = lum
    else:
        ink = ImageChops.lighter(ImageOps.invert(lum), rgb.convert("HSV").getchannel("S"))
    ink = ImageChops.multiply(ink, alpha)
    lo, hi = int(low * 255), int(high * 255)
    return ink.point(lambda v: 0 if v <= lo else 255 if v >= hi else int((v - lo) * 255 / (hi - lo)))


def build(raw, opts):
    mask = ink_mask(Image.open(raw), opts.get("invert", False), opts.get("low", 0.15), opts.get("high", 0.55))
    box = mask.point(lambda v: 255 if v > 12 else 0).getbbox()
    if not box:
        raise ValueError("no ink found (try invert: true or a lower 'low')")
    mask = mask.crop(box)
    pad = round(mask.height * PAD)
    mask = ImageOps.expand(mask, border=pad, fill=0)
    w = min(MAX_WIDTH, round(mask.width * HEIGHT / mask.height))
    h = round(mask.height * w / mask.width)
    mask = mask.resize((w, h), Image.LANCZOS)
    out = Image.new("RGBA", mask.size, (0, 0, 0, 0))
    out.putalpha(mask)
    return out


def main():
    wanted = set(sys.argv[1:])
    opts = options()
    OUT.mkdir(parents=True, exist_ok=True)
    raws = sorted(p for p in RAW.glob("*") if p.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp"))
    if wanted:
        raws = [p for p in raws if p.stem in wanted]
    stems = [p.stem for p in raws]
    for dup in sorted({s for s in stems if stems.count(s) > 1}):
        print(f"{dup}: WARNING several raw files share this name; the last one processed wins")
    if not raws:
        sys.exit(f"No raw logos found in {RAW.relative_to(ROOT)}")
    for raw in raws:
        o = opts.get(raw.stem) or {}
        try:
            img = build(raw, o)
        except ValueError as e:
            print(f"{raw.stem}: ERROR {e}")
            continue
        img.save(OUT / f"{raw.stem}.png", optimize=True)
        name = o.get("name") or "(no name in data/logos.yaml)"
        print(f"{raw.stem}: {img.width}x{img.height}  {name}")


if __name__ == "__main__":
    main()
