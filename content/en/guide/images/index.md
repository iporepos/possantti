---
title: "Images"
description: "One photo or figure, several in one frame, or two compared."
group: "Figures"
weight: 10
---

## img

Figure with image, caption, and credit. `layouts/shortcodes/img.html` → `layouts/partials/img.html`.

### Parameters

| Param           | Default                | Description                                                                                           |
|-----------------|-------------------------|---------------------------------------------------------------------------------------------------------|
| `src`           | —                       | Image URL (absolute or site-relative). Required unless `key` is set.                                   |
| `key`           | —                       | Lookup into `data/images.yaml` — supplies `src`/`alt`/`caption`/`credit`/`width` as fallbacks. Required unless `src` is set. |
| `title`         | `""`                    | Bold hook phrase before the caption, for readers skimming the post. Also read from `images.yaml`. |
| `title_sep`     | `.`                     | Separator between title and caption. Punctuation (`.` `:` `;` `,`) sits on the title with a space after; anything else (`\|`, `–`, `—`) is padded with a space each side. |
| `caption`       | `""`                    | Caption text.                                                                                            |
| `credit`        | `""` → italic "Undefined" | Credit text. Any existing `(c)`/`©` is stripped; output is always prefixed with a single `©`.        |
| `alt`           | `""`                    | Alt text.                                                                                                |
| `width`         | `70%`                   | Image width, as a % of the text column. Bare numbers are treated as percent (`width=80` == `"80%"`).   |
| `align`         | `left`                  | Horizontal position of the image+caption block: `left` \| `center` \| `right`.                          |
| `width_caption` | mirrors `width`         | Caption box width, same % rules as `width`. Pass `width_caption=100` for the full text column regardless of image width. |
| `align_caption` | `left`                  | Caption text-align: `left` (ragged-right) \| `center` \| `right`.                                       |

### Default

```text
{{</* img src="https://photos.possantti.net/covers/canela-1.jpg" caption="Caracol Falls — Canela's iconic landmark." */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" caption="Caracol Falls — Canela's iconic landmark." >}}

### Title

`title` puts a bold hook before the caption; `title_sep` changes the separator.

```text
{{</* img src="..." title="Caracol Falls" caption="..." */>}}
{{</* img src="..." title="Caracol Falls" title_sep="|" caption="..." */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" title="Caracol Falls" caption="A reader in a hurry gets the point from the bold title; the caption carries the detail. Default separator is a period, as journals use when there is no figure number." >}}

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" title="Caracol Falls" title_sep="|" caption="Same figure with title_sep=\"|\"." >}}

### Width

`width=40`: the caption takes the image's width by default.

```text
{{</* img src="..." width=40 caption="Narrower image." */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 caption="Narrower image — the caption box shrinks to match the 40% image width, which is the default." >}}

### Caption width

`width_caption=100`: the caption spans the text column, whatever the image width.

```text
{{</* img src="..." width=40 width_caption=100 caption="..." */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 width_caption=100 caption="Same 40% image, but width_caption=100 forces the caption to span the full text column instead of mirroring the image." >}}

### Position

`align="center"` and `align="right"` move the whole block.

```text
{{</* img src="..." width=40 align="center" */>}}
{{</* img src="..." width=40 align="right" */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 align="center" caption="align=\"center\"" >}}

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 align="right" caption="align=\"right\"" >}}

### Caption alignment

`align_caption="center"` moves only the caption text; the block stays put.

```text
{{</* img src="..." width=40 align_caption="center" */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 align_caption="center" caption="align_caption=\"center\" only changes how the caption text wraps inside its box — the block itself is still left-positioned by default." >}}

### Credit

An empty/missing credit falls back to italic "Undefined"; an existing `(c)` or `©` in the string is stripped before the single `©` prefix is added.

```text
{{</* img src="..." caption="No credit supplied" credit="" */>}}
{{</* img src="..." caption="Credit with a redundant (c)" credit="(c) Jane Doe" */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 caption="No credit supplied" credit="" >}}

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 caption="Credit with a redundant (c)" credit="(c) Jane Doe" >}}

### Image from the catalogue

`key` looks the image up in `data/images.yaml`.

```text
{{</* img key="basin_map" */>}}
```

{{< img key="basin_map" >}}

## album

Several photos in one figure, like an Instagram post: one photo at a time, swiped on touch screens, stepped with the side arrows, the dots or the arrow keys; one caption for all. Past 5 photos the dots shrink toward the ends, as on Instagram: 3 full-size dots around the photo shown, then a smaller and a tiny one on each side. `layouts/shortcodes/album.html` + `static/js/album.js` (no library: a sideways-scrolling track that snaps one photo at a time).

Photos go in the shortcode body, one per line: `image` or `image | alt`. The image is a `data/images.yaml` key (which also brings its alt text), a page-bundle file, a site path or a URL. Without an alt, each photo gets "Photo n / N: caption".

### Parameters

| Param           | Default         | Description                                                                                                      |
|-----------------|-----------------|------------------------------------------------------------------------------------------------------------------|
| `ratio`         | `auto`          | Frame shape: `auto` (the first photo's), or `w:h` such as `1:1`, `4:5`, `3:2`. Setting it avoids a jump in height while the first photo loads. |
| `fit`           | `cover`         | Photos of another shape: `cover` crops them to the frame (as Instagram does); `contain` shows them whole, on panel-coloured bands. |
| `start`         | `1`             | Photo shown first, 1-based.                                                                                      |
| `title`, `title_sep` | `""`, `.`  | Bold hook before the caption. Same behavior as `img`.                                                           |
| `caption`       | `""`            | One caption for the whole album. Same behavior as `img`.                                                        |
| `credit`        | `""` → italic "Undefined" | Same normalization as `img`.                                                                          |
| `width`         | `70%`           | Same as `img`.                                                                                                   |
| `align`         | `left`          | Same as `img`.                                                                                                   |
| `width_caption` | mirrors `width` | Same as `img`.                                                                                                   |
| `align_caption` | `left`          | Same as `img`.                                                                                                   |

### Default

Photos by their keys in `data/images.yaml`; the frame takes the first photo's shape.

```text
{{</* album caption="..." credit="..." */>}}
Photo_Possantti_2025_c
Photo_Possantti_2025_d
Photo_Possantti_2025_e
{{</* /album */>}}
```

{{< album caption="Lake Guaíba, Porto Alegre, 2025: ripples in the fall and the winter, reflections in the fall." credit="Iporã Possantti" >}}
Photo_Possantti_2025_c
Photo_Possantti_2025_d
Photo_Possantti_2025_e
{{< /album >}}

### Many photos

The dots shrink toward the ends.

```text
{{</* album ratio="4:3" caption="..." credit="..." */>}}
Photo_Possantti_2023_a
...nine photos...
Photo_Possantti_2026_mato-fino_b
{{</* /album */>}}
```

{{< album ratio="4:3" caption="Water, 2023–2026: Garapiá Falls, the Morro do Osso and Borussia creeks, the creek at Cave Park, Lake Guaíba and Mato Fino Falls." credit="Iporã Possantti" >}}
Photo_Possantti_2023_a
Photo_Possantti_2023_b
Photo_Possantti_2024_a
Photo_Possantti_2024_c
Photo_Possantti_2025_a
Photo_Possantti_2025_c
Photo_Possantti_2025_d
Photo_Possantti_2025_e
Photo_Possantti_2026_mato-fino_b
{{< /album >}}

### Square frame

`ratio="1:1"`: the photos are cropped to fill the frame.

```text
{{</* album ratio="1:1" width=50 caption="..." credit="..." */>}}
Photo_Possantti_2023_a
Photo_Possantti_2023_b
Photo_Possantti_2024_a
Photo_Possantti_2024_c
{{</* /album */>}}
```

{{< album ratio="1:1" width=50 caption="Garapiá Falls (2023), Morro do Osso Creek and the creek at Borussia Hill (2024)." credit="Iporã Possantti" >}}
Photo_Possantti_2023_a
Photo_Possantti_2023_b
Photo_Possantti_2024_a
Photo_Possantti_2024_c
{{< /album >}}

### Whole photos

`ratio="1:1" fit="contain"`: the same frame, with whole photos on bands.

```text
{{</* album ratio="1:1" fit="contain" width=50 caption="..." credit="..." */>}}
Photo_Possantti_2023_a
Photo_Possantti_2023_b
Photo_Possantti_2024_a
Photo_Possantti_2024_c
{{</* /album */>}}
```

{{< album ratio="1:1" fit="contain" width=50 caption="Garapiá Falls (2023), Morro do Osso Creek and the creek at Borussia Hill (2024)." credit="Iporã Possantti" >}}
Photo_Possantti_2023_a
Photo_Possantti_2023_b
Photo_Possantti_2024_a
Photo_Possantti_2024_c
{{< /album >}}

## before_after

Drag-to-reveal comparison slider (e.g. draft vs. final, before vs. after treatment). Pure CSS clip-path reveal + a small JS drag/keyboard handler — no external library. `layouts/shortcodes/before_after.html` → `layouts/partials/before-after.html`.

### Parameters

| Param           | Default         | Description                                                                                                   |
|-----------------|-----------------|-----------------------------------------------------------------------------------------------------------------|
| `before`        | —               | Image for the "before" side — a `data/images.yaml` key, or a direct URL/path. Required.                       |
| `after`         | —               | Image for the "after" side — same resolution rules. Required.                                                 |
| `before_label`  | `Before`        | Tag text on the before side.                                                                                    |
| `after_label`   | `After`         | Tag text on the after side.                                                                                     |
| `ruler`         | `after`         | Which image's aspect ratio sizes the box: `before` \| `after`. The other image is cropped (`object-fit: cover`) to fill it. |
| `direction`     | `horizontal`    | Drag axis: `horizontal` \| `vertical`.                                                                          |
| `position`      | `50`            | Initial reveal position, 0–100.                                                                                  |
| `title`, `title_sep` | `""`, `.`  | Bold hook before the caption. Same behavior as `img`.                                                           |
| `caption`       | `""`            | Caption text. Same behavior as `img`.                                                                           |
| `credit`        | `""` → italic "Undefined" | Credit text. Same normalization as `img`: any existing `(c)`/`©` is stripped; output is always prefixed with a single `©`. |
| `width`         | `100%`          | Slider width. Same as `img`: bare numbers are treated as percent (`width=80` == `"80%"`); any other CSS unit (e.g. `"500px"`) passes through unchanged. |
| `align`         | `left`          | Same as `img`: horizontal position of the slider+caption block — `left` \| `center` \| `right`.                 |
| `width_caption` | mirrors `width` | Same as `img`: caption box width. Pass `width_caption=100` for the full text column regardless of slider width. |
| `align_caption` | `left`          | Same as `img`: caption text-align — `left` (ragged-right) \| `center` \| `right`.                               |

### Default

```text
{{</* before_after before="..." after="..." caption="Drag the handle to compare." */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-1.jpeg" after="https://images.possantti.net/story/B005/final-example-1.jpeg" caption="Default: drag the handle to compare." >}}

### Box shape

`ruler="before"`: the other image's aspect ratio sizes the box.

```text
{{</* before_after before="..." after="..." ruler="before" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-2.jpeg" after="https://images.possantti.net/story/B005/final-example-2.jpeg" ruler="before" caption="ruler=\"before\" — box sized by the before image instead of the default after image." >}}

### Vertical

`direction="vertical"`: the slider moves up and down.

```text
{{</* before_after before="..." after="..." direction="vertical" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-3.jpeg" after="https://images.possantti.net/story/B005/final-example-3.jpeg" direction="vertical" caption="direction=\"vertical\" — drag up/down instead of left/right." >}}

### Start and labels

`position` sets where the handle starts; the labels can be your own.

```text
{{</* before_after before="..." after="..." position="25" before_label="Draft" after_label="Final" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-1.jpeg" after="https://images.possantti.net/story/B005/final-example-1.jpeg" position="25" before_label="Draft" after_label="Final" caption="position=\"25\" starts the reveal near the left edge; labels renamed via before_label/after_label." >}}

### Width and position

`width=40` and `align="center"` follow the same rules as in `img`.

```text
{{</* before_after before="..." after="..." width=40 align="center" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-2.jpeg" after="https://images.possantti.net/story/B005/final-example-2.jpeg" width=40 align="center" caption="width=40 align=\"center\" — narrower slider, centered in the column." >}}

### Caption width

`width_caption=100`: the caption spans the text column, whatever the slider width.

```text
{{</* before_after before="..." after="..." width=40 width_caption=100 */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-3.jpeg" after="https://images.possantti.net/story/B005/final-example-3.jpeg" width=40 width_caption=100 caption="Same 40% slider, but width_caption=100 forces the caption to span the full text column instead of mirroring the slider." >}}

### Credit

Same rules as in `img`.

An empty/missing credit falls back to italic "Undefined"; an existing `(c)` or `©` in the string is stripped before the single `©` prefix is added.

```text
{{</* before_after before="..." after="..." credit="(c) Jane Doe" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-1.jpeg" after="https://images.possantti.net/story/B005/final-example-1.jpeg" width=40 caption="Credit with a redundant (c)" credit="(c) Jane Doe" >}}
