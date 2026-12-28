---
title: "Visual identity"
description: "Fonts, text sizes and colours, as they are now."
group: "Identity"
weight: 5
---

What the site uses now, measured on 26 December 2026: the ground to improve from. Ideas for that are at the [end](#for-later).

**The idea.** Light mode is the default: a cream page, like the paper of a book, comfortable to read, with pastel tones from the logo. Dark mode is the night: colours that seem to shine on their own, like fireflies in a night sky, without glow effects. The page is a neutral black and the chart panels slightly bluish. Both should look like science first.

## Fonts

| Font | Voice | Where |
|---|---|---|
| <span style="font-family:'Source Serif 4',serif;font-size:var(--fs-md)">Source Serif 4</span> | the author talking to the reader | paragraphs, abstracts, section intros, About |
| <span style="font-family:'Source Sans 3',sans-serif;font-size:var(--fs-md)">Source Sans 3</span> | everything else | headings, menu, captions, tags, tables, all text in charts and maps |
| <span style="font-family:Consolas,monospace;font-size:var(--fs-md)">Consolas</span> | code | code, citations to copy |

Both Source fonts are served by the site itself (`assets/sass/_fonts.scss`). Consolas is not: it comes from the reader's device, and most phones and Macs show another font instead.

## Text sizes

Six sizes for the pages, in `assets/sass/main.scss`:

| Name | Size | In points | Where |
|---|---|---|---|
| `xl` | <span style="font-size:var(--fs-xl)">32 px</span> | 24 pt | page title |
| `lg` | <span style="font-size:var(--fs-lg)">24 px</span> | 18 pt | headings (h2) |
| `md` | <span style="font-size:var(--fs-md)">20 px</span> | 15 pt | smaller headings, card titles |
| `base` | <span style="font-size:var(--fs-base)">16 px</span> | 12 pt | paragraphs, lists, menu |
| `sm` | <span style="font-size:var(--fs-sm)">14 px</span> | 10.5 pt | captions, credits, sidebar, publication details |
| `xs` | <span style="font-size:var(--fs-xs)">12 px</span> | 9 pt | image tags, slider labels, footer, map legend, page links |

One px is 0.75 pt on a screen: 6 pt is 8 px, 8 pt is 10.7 px.

### Inside charts and maps

These set their sizes in their own code, outside the six above:

| Text | Computer | Phone |
|---|---|---|
| axis tick labels, legends | 12 px (9 pt) | **11 px (8.25 pt)** |
| axis titles, value labels | 12 px (9 pt); 13 px in `scatter3d` | 12 px (9 pt) |
| buttons (Lin, Log, 10 yr…), hover box | 13–14 px | 13–14 px |
| `datamap`: city names | 12 px (9 pt) | 12 px (9 pt) |
| `datamap`: scale bar, corner coordinates | **11 px (8.25 pt)** | **11 px (8.25 pt)** |
| `datamap`: colour bar title, tick labels | 14 px, 12 px | 14 px, 12 px |
| `datamaplab`: menus; histogram title, readout, tick labels | 14 px; 14, 13, 12 px | 16 px; 14, 13, 12 px |

A chart in a narrow figure (`width=60`) uses its phone sizes on a computer too.

### Inside pictures

Text that is part of an image shrinks with it. The rain, SPI-3 and catchment maps are 1200 px wide and shown at 396 px (`width=60`), about a third of their size. Approximate sizes, measured on the pictures:

| Text in the picture | Computer | Phone |
|---|---|---|
| coordinates (90°W, 10°S) | **8 px (6 pt)** | **7 px (5 pt)** |
| legend and axis of the levels plot | 10 px (7.5 pt) | **9 px (6.5 pt)** |
| colour bar numbers | 12 px (9 pt) | 10 px (7.5 pt) |

## Colours

### The logo

![The logo](/logo.png)

{{< swatches >}}
Paper | #f2f0ec | - | the light page itself
Moss | #414640 | - | lines, light mode
Khaki | #cbc9ac | #cbc9ac | lines, dark mode
Sand | #cebb9c | #cebb9c | lines, dark mode
Olive | #adab88 | - | lines, deepened to `#8f8d6a`
Indigo | #5b6c9b | - | lines, light mode
Lavender | #d6dbf5 | #d6dbf5 | lines, dark mode
Water blue | #78a6bf | - | not used yet; the accent is close to a darker version
Dark olive | #423f31 | - | not used yet
{{< /swatches >}}

### Page and text

{{< swatches >}}
Page | #f2f0ec | #1a1a1a | background
Panel | #e8e5de | #1b1d25 | chart background; code blocks in light mode
Text | #434648 | #babdc4 | paragraphs
Headings | #0d122b | #eaeaea | titles, site name
Accent | #3f6b82 | #77a8fd | links, active items, first line of a chart
Quiet grey | #6b7886 | #767f87 | axes, tick labels, small notes, lines of the map of pages
{{< /swatches >}}

### Charts

{{< swatches >}}
`line` | #3f6b82 | #77a8fd | first or only line (the accent)
`series2` | #414640 | #cbc9ac | second line
`series3` | #5b6c9b | #d6dbf5 | third line
`series4` | #8f8d6a | #cebb9c | fourth line
`bar` | #8a83c6 | #9190d6 | bars, rain
`bar-deep` | #4d43a8 | #c5c4ff | a line over lilac bands
`hot` | #c2571a | #ff9a5c | temperature, the record under the cursor
`muted` | #7b8794 | #8a929b | background records
`navy` | #1f3fa6 | #8c9cff | not used now
{{< /swatches >}}

### Maps

{{< swatches >}}
Posts | #0b7285 | #4fd1c5 | map of pages
Projects | #5c8c14 | #d6f56a | map of pages
Publications | #8f63d8 | #b592ff | map of pages
Water | #cdd8df | #10131a | `datamap`
Land | #dcdbd6 | #2a2d36 | `datamap`
{{< /swatches >}}

Set in `static/css/custom.css` (`--chart-…`, `--pg-…`, `--map-…`) and `assets/sass/main.scss`.

### Data colours

Values painted on a map or a plot use [Crameri's scientific colour maps](https://www.fabiocrameri.ch/colourmaps/). They belong to the data, not to the identity: they are even, readable with colour blindness and in grey print, and are never recoloured to match the site.

## Reading checks

**Contrast with the background.** The usual minimum (WCAG) is 4.5 for small text and 3 for lines and dots.

| Colour | On the light page | On the light panel | On the dark page |
|---|---|---|---|
| Text | 8.4 | 7.6 | 9.3 |
| Accent | 5.1 | 4.6 | 7.3 |
| Quiet grey | **4.0** | **3.6** | **4.3** |
| `series4` (olive) | 3.0 | **2.7** | 9.3 |
| `bar` (lilac) | 3.0 | **2.7** | 5.9 |

**Colours side by side.** How far apart two colours look, for normal vision and for the most common kinds of colour blindness (red-green), simulated. Under 15 for normal vision, or 8 with colour blindness, they are easy to confuse.

| Pair | Normal vision | Red-green colour blindness | |
|---|---|---|---|
| light: `line` and `series3` | 6 | 5 | **too close, for everyone** |
| light: `series3` and `series4` | 13 | 13 | a little close |
| light: `line` and `series4` | 14 | 12 | a little close |
| dark: `series2` and `series4` | 4 | 4 | **too close, for everyone** |
| dark: `series2` and `series3` | 12 | 12 | a little close |
| dark: `line` and `bar` | 9 | 7 | **too close** |
| map of pages: posts and projects | 18–21 | 18 | clear |
| map of pages: posts and publications | 21–23 | 13 | clear |
| map of pages: projects and publications | 32–37 | 26–34 | clear |

## For later

Kept as it is for now. If we come back to it:

1. **Smallest text:** a hard floor of 6 pt (8 px), and the working minimum for labels: 8 pt (10.7 px) or more.
2. **Text inside pictures:** the only text at or under 6 pt. Larger figures, larger text in the originals, or no coordinates.
3. **Chart sizes:** bring them into the same scale as the pages.
4. **Quiet grey:** a little darker in light mode and lighter in dark mode, since it carries the smallest text.
5. **Line colours:** a set that stays in the logo's family and passes the check above, in both modes.
6. **More palettes** for the future, each checked before it is adopted.
