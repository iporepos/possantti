---
title: "Style Guide"
noindex: true
toc: true
---

Internal reference for this site's custom shortcodes and partials, plus short how-tos for the built-in features that are easiest to get wrong (equations, video embeds, code blocks) — not linked from the main navigation, listed only in the footer. Documents parameters and defaults, with live rendered examples so behaviour is visible, not just described. English only.

## img

Figure with image, caption, and credit. `layouts/shortcodes/img.html` → `layouts/partials/img.html`.

<p class="sg-subheading">Parameters</p>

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

<p class="sg-subheading">Default</p>

```text
{{</* img src="https://photos.possantti.net/covers/canela-1.jpg" caption="Caracol Falls — Canela's iconic landmark." */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" caption="Caracol Falls — Canela's iconic landmark." >}}

<p class="sg-subheading"><code>title</code> and <code>title_sep</code> — bold hook before the caption</p>

```text
{{</* img src="..." title="Caracol Falls" caption="..." */>}}
{{</* img src="..." title="Caracol Falls" title_sep="|" caption="..." */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" title="Caracol Falls" caption="A reader in a hurry gets the point from the bold title; the caption carries the detail. Default separator is a period, as journals use when there is no figure number." >}}

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" title="Caracol Falls" title_sep="|" caption="Same figure with title_sep=\"|\"." >}}

<p class="sg-subheading"><code>width=40</code> — caption mirrors image width by default</p>

```text
{{</* img src="..." width=40 caption="Narrower image." */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 caption="Narrower image — the caption box shrinks to match the 40% image width, which is the default." >}}

<p class="sg-subheading"><code>width_caption=100</code> — caption ignores image width</p>

```text
{{</* img src="..." width=40 width_caption=100 caption="..." */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 width_caption=100 caption="Same 40% image, but width_caption=100 forces the caption to span the full text column instead of mirroring the image." >}}

<p class="sg-subheading"><code>align="center"</code> and <code>align="right"</code> — block position</p>

```text
{{</* img src="..." width=40 align="center" */>}}
{{</* img src="..." width=40 align="right" */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 align="center" caption="align=\"center\"" >}}

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 align="right" caption="align=\"right\"" >}}

<p class="sg-subheading"><code>align_caption="center"</code> — caption text only, block stays put</p>

```text
{{</* img src="..." width=40 align_caption="center" */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 align_caption="center" caption="align_caption=\"center\" only changes how the caption text wraps inside its box — the block itself is still left-positioned by default." >}}

<p class="sg-subheading">Credit normalization</p>

An empty/missing credit falls back to italic "Undefined"; an existing `(c)` or `©` in the string is stripped before the single `©` prefix is added.

```text
{{</* img src="..." caption="No credit supplied" credit="" */>}}
{{</* img src="..." caption="Credit with a redundant (c)" credit="(c) Jane Doe" */>}}
```

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 caption="No credit supplied" credit="" >}}

{{< img src="https://photos.possantti.net/covers/canela-1.jpg" width=40 caption="Credit with a redundant (c)" credit="(c) Jane Doe" >}}

<p class="sg-subheading"><code>key</code> — lookup from <code>data/images.yaml</code></p>

```text
{{</* img key="basin_map" */>}}
```

{{< img key="basin_map" >}}

## album

Several photos in one figure, like an Instagram post: one photo at a time, swiped on touch screens, stepped with the side arrows, the dots or the arrow keys; one caption for all. Past 5 photos the dots shrink toward the ends, as on Instagram: 3 full-size dots around the photo shown, then a smaller and a tiny one on each side. `layouts/shortcodes/album.html` + `static/js/album.js` (no library: a sideways-scrolling track that snaps one photo at a time).

Photos go in the shortcode body, one per line: `image` or `image | alt`. The image is a `data/images.yaml` key (which also brings its alt text), a page-bundle file, a site path or a URL. Without an alt, each photo gets "Photo n / N: caption".

<p class="sg-subheading">Parameters</p>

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

<p class="sg-subheading">Default — keys from <code>data/images.yaml</code>, the first photo's shape</p>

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

<p class="sg-subheading">Many photos — the dots shrink toward the ends</p>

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

<p class="sg-subheading"><code>ratio="1:1"</code> — square frame, photos cropped to fill it</p>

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

<p class="sg-subheading"><code>ratio="1:1" fit="contain"</code> — the same, whole photos on bands</p>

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

<p class="sg-subheading">Parameters</p>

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

<p class="sg-subheading">Default</p>

```text
{{</* before_after before="..." after="..." caption="Drag the handle to compare." */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-1.jpeg" after="https://images.possantti.net/story/B005/final-example-1.jpeg" caption="Default: drag the handle to compare." >}}

<p class="sg-subheading"><code>ruler="before"</code> — the other image's aspect ratio sizes the box</p>

```text
{{</* before_after before="..." after="..." ruler="before" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-2.jpeg" after="https://images.possantti.net/story/B005/final-example-2.jpeg" ruler="before" caption="ruler=\"before\" — box sized by the before image instead of the default after image." >}}

<p class="sg-subheading"><code>direction="vertical"</code></p>

```text
{{</* before_after before="..." after="..." direction="vertical" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-3.jpeg" after="https://images.possantti.net/story/B005/final-example-3.jpeg" direction="vertical" caption="direction=\"vertical\" — drag up/down instead of left/right." >}}

<p class="sg-subheading"><code>position</code> and custom labels</p>

```text
{{</* before_after before="..." after="..." position="25" before_label="Draft" after_label="Final" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-1.jpeg" after="https://images.possantti.net/story/B005/final-example-1.jpeg" position="25" before_label="Draft" after_label="Final" caption="position=\"25\" starts the reveal near the left edge; labels renamed via before_label/after_label." >}}

<p class="sg-subheading"><code>width=40</code> and <code>align="center"</code> — same sizing/position rules as <code>img</code></p>

```text
{{</* before_after before="..." after="..." width=40 align="center" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-2.jpeg" after="https://images.possantti.net/story/B005/final-example-2.jpeg" width=40 align="center" caption="width=40 align=\"center\" — narrower slider, centered in the column." >}}

<p class="sg-subheading"><code>width_caption=100</code> — caption ignores slider width</p>

```text
{{</* before_after before="..." after="..." width=40 width_caption=100 */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-3.jpeg" after="https://images.possantti.net/story/B005/final-example-3.jpeg" width=40 width_caption=100 caption="Same 40% slider, but width_caption=100 forces the caption to span the full text column instead of mirroring the slider." >}}

<p class="sg-subheading">Credit normalization — identical to <code>img</code></p>

An empty/missing credit falls back to italic "Undefined"; an existing `(c)` or `©` in the string is stripped before the single `©` prefix is added.

```text
{{</* before_after before="..." after="..." credit="(c) Jane Doe" */>}}
```

{{< before_after before="https://images.possantti.net/story/B005/draft-example-1.jpeg" after="https://images.possantti.net/story/B005/final-example-1.jpeg" width=40 caption="Credit with a redundant (c)" credit="(c) Jane Doe" >}}

## timelapse

Step through a set of same-size images by date (daily rain maps, satellite scenes) instead of an animated GIF: drag or click the date track, use the arrow keys (`Home`/`End` jump to the ends), or press play. Small JS handler, no external library. `layouts/shortcodes/timelapse.html` → `layouts/partials/frameslider.html` + `static/js/frameslider.js` (shared with `variable`). The film-strip button downloads the slider as a GIF: every frame with its tag (and the chart, when there is one) plus the credit, at the play interval; photos on another host need a CORS rule there.

Frames go in the shortcode body, one per line: `label | image`. The image is a `data/images.yaml` key or a direct URL/path. The label is shown on the image tag and under the track; dates (`YYYY-MM-DD`, `YYYY-MM`, `YYYY`) read as "10 Oct 2026", "Apr 2024", "2026" (see `dates`), anything else as written.

<p class="sg-subheading">Parameters</p>

| Param           | Default         | Description                                                                                                   |
|-----------------|-----------------|-----------------------------------------------------------------------------------------------------------------|
| `spacing`       | `time`          | Tick placement: `time` \| `even`. `time` spaces ticks by the real gap between dates, so jumps in the series show as gaps. Needs labels as `YYYY`, `YYYY-MM` or `YYYY-MM-DD`; any other label falls back to `even`. |
| `play`          | `true`          | Show the play button. Playback loops; any manual interaction stops it.                                          |
| `tag`           | `true`          | Show the current label on the top-left of the image. `false` when the image already carries it (e.g. in its title). |
| `labels`        | `auto`          | Tick labels under the track: `auto` shows all that fit without overlapping (first and last always); `ends` only the first and last, for long series (30+ frames); `active` only the current frame's label, which moves with the thumb; `ends-active` the first and last plus the current one (an end label steps aside while the current one would overlap it); `none` hides them all. |
| `from`, `to`    | first / last frame | Track range for `spacing="time"` when it should be wider than the frames, e.g. the whole year a plot below covers: `YYYY`, `YYYY-MM` or `YYYY-MM-DD`. `to` as `YYYY` / `YYYY-MM` means the end of that year / month, so `from=2026 to=2026` spans all of 2026. Frames outside the range widen it. |
| `axis`          | none            | Calendar axis for `spacing="time"`: `month` \| `year` \| `auto` (months up to two years, years beyond). Regular ticks hang below the rail with the month or year centred in its span; the frame ticks point up in the accent, marking where there is data, so irregular series (field photos, satellite passes) read against a regular calendar. The tick labels then show only the current frame's date, and axis labels under it step aside. |
| `dates`         | `readable`      | Date labels on the image tag, the ticks and for screen readers: `readable` shows `2026-10-10` as "10 Oct 2026" (pt-br "10 out 2026"), `2024-04` as "Apr 2024"; `iso` keeps them as written. Labels that aren't dates stay as written. |
| `series`        | none            | A record drawn between the photos and the slider, on the slider's time window, with a marker that jumps to the frame shown (example below). With `series_height` (default 140px) and the chart params of `timeseries`. |
| `id`            | none            | Name for the figure, so a separate chart can follow it (`timeseries follow="<id>"`).                             |
| `autoplay`      | `false`         | Start playing like a GIF when the figure scrolls into view (pauses off-screen). Stays stopped once the reader pauses or uses the track. Ignored under the reader's reduced-motion setting. |
| `interval`      | `1000`          | Play speed, milliseconds per frame.                                                                              |
| `start`         | `1`             | Frame shown on load, 1-based.                                                                                    |
| `loop`          | `restart`       | Play loop: `restart` jumps back to the first frame; `bounce` runs back and forth (the `variable` default).       |
| `gif`           | `low`           | GIF download size: `low` (640px, 128 colours), `mid` (800px, 128), `hi` (1080px, 256), at most the photo's own width. 11 photos with a chart: about 1.7 / 2.6 / 5.3 MB. |
| `title`, `title_sep` | `""`, `.`  | Bold hook before the caption. Same behavior as `img`.                                                           |
| `caption`       | `""`            | Caption text. Same behavior as `img`.                                                                           |
| `credit`        | `""` → italic "Undefined" | Same normalization as `img`.                                                                          |
| `width`         | `100%`          | Same as `before_after`.                                                                                         |
| `align`         | `left`          | Same as `img`.                                                                                                   |
| `width_caption` | mirrors `width` | Same as `img`.                                                                                                   |
| `align_caption` | `left`          | Same as `img`.                                                                                                   |

<p class="sg-subheading"><code>autoplay=true tag=false</code> — consecutive months, playing like a GIF</p>

The map title already names the month, so the image tag is off. Short tick labels (`Jan` … `Dec`) keep all twelve on the track; they aren't dates, so spacing falls back to `even`, which is what monthly steps want anyway.

```text
{{</* timelapse width=60 width_caption=100 autoplay=true tag=false caption="..." credit="..." */>}}
Jan | https://.../chirps-rain-south-america-2024-01-en.jpg
Feb | https://.../chirps-rain-south-america-2024-02-en.jpg
...
Dec | https://.../chirps-rain-south-america-2024-12-en.jpg
{{</* /timelapse */>}}
```

{{< timelapse width=60 width_caption=100 autoplay=true tag=false caption="Monthly rainfall over South America in 2024." credit="Iporã Possantti, data: CHIRPS" >}}
Jan | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-01-en.jpg
Feb | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-02-en.jpg
Mar | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-03-en.jpg
Apr | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-04-en.jpg
May | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-05-en.jpg
Jun | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-06-en.jpg
Jul | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-07-en.jpg
Aug | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-08-en.jpg
Sep | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-09-en.jpg
Oct | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-10-en.jpg
Nov | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-11-en.jpg
Dec | https://images.possantti.net/story/animations/chirps-rain-south-america-2024-12-en.jpg
{{< /timelapse >}}

<p class="sg-subheading">Gaps in the series — <code>spacing="time"</code> (default) vs. <code>spacing="even"</code></p>

Same months picked with gaps (as with skipped satellite passes). With the default `time` spacing the ticks keep the real gaps; `even` gives every frame the same step. Labels must be dates here (`YYYY-MM`); crowded ones hide, and the first and last always show.

```text
{{</* timelapse width=60 width_caption=100 start=3 tag=false */>}}
2024-01 | ...
2024-04 | ...
2024-05 | ...
2024-06 | ...
2024-09 | ...
2024-12 | ...
{{</* /timelapse */>}}
```

{{< timelapse width=60 width_caption=100 start=3 tag=false caption="SPI-3 over South America, 2024 — spacing=\"time\": the track jumps over Feb–Mar, Jul–Aug and Oct–Nov. Opens on May, the month of the Rio Grande do Sul floods." credit="Iporã Possantti, data: CHIRPS" >}}
2024-01 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-01-en.jpg
2024-04 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-04-en.jpg
2024-05 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-05-en.jpg
2024-06 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-06-en.jpg
2024-09 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-09-en.jpg
2024-12 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-12-en.jpg
{{< /timelapse >}}

{{< timelapse width=60 width_caption=100 start=3 tag=false spacing="even" play=false caption="spacing=\"even\" play=false — one equal step per frame, no play button." credit="Iporã Possantti, data: CHIRPS" >}}
2024-01 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-01-en.jpg
2024-04 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-04-en.jpg
2024-05 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-05-en.jpg
2024-06 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-06-en.jpg
2024-09 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-09-en.jpg
2024-12 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-12-en.jpg
{{< /timelapse >}}

<p class="sg-subheading">Calendar axis — <code>axis="month"</code> with <code>from</code> / <code>to</code></p>

For irregular series (field photos, satellite passes), a regular calendar under the track. Month ticks hang below the rail with each month centred in its span; the frame ticks point up in the accent, marking where there is data. The tick labels then show only the current frame's date, in the same row, and the month under it steps aside. Here `from=2024 to=2024` stretches the track over the whole year, so the gaps before and after the frames show too. Use `axis="year"` for multi-year series, or `auto` to pick (months up to two years).

```text
{{</* timelapse width=60 width_caption=100 start=3 tag=false from=2024 to=2024 axis="month" */>}}
2024-01 | ...
2024-04 | ...
...
{{</* /timelapse */>}}
```

{{< timelapse width=60 width_caption=100 start=3 tag=false from=2024 to=2024 axis="month" caption="SPI-3 over South America, 2024 — axis=\"month\": the months stay on a regular calendar below the rail; the six frames tick above it." credit="Iporã Possantti, data: CHIRPS" >}}
2024-01 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-01-en.jpg
2024-04 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-04-en.jpg
2024-05 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-05-en.jpg
2024-06 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-06-en.jpg
2024-09 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-09-en.jpg
2024-12 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-12-en.jpg
{{< /timelapse >}}

<p class="sg-subheading">Timelapse + chart — <code>series</code></p>

One figure: the photos, a short chart of a record over the same window, the slider, the chart's buttons (Lin \| Log, CSV, PNG), then the caption. The plot area lines up with the slider rail and the calendar axis under the rail dates both, so the marker (filled dot with its value) sits right above the handle and jumps with it; hollow dots mark every frame's date, and a click on the chart jumps the slider to the nearest frame. Frame dates are matched to the record by day, else to the nearest date (`2024-04` → the 1 April value). Takes the chart params of `timeseries` (`ytitle`, `units`, `scale`, `download`, `png`, `name`…) plus `series_height` (default 140px). Below, the SPI-3 frames over a synthetic monthly SPI-3 series; SPI has no units and goes negative, so no units and no log switch.

```text
{{</* timelapse width=60 width_caption=100 start=3 tag=false from=2024 to=2024 axis="month" series="spi3-2024.json" ytitle="SPI-3" scaleswitch=false name="spi3" caption="..." credit="..." */>}}
2024-01 | ...
...
{{</* /timelapse */>}}
```

{{< timelapse width=60 width_caption=100 start=3 tag=false from=2024 to=2024 axis="month" series="spi3-2024.json" ytitle="SPI-3" scaleswitch=false name="spi3" caption="SPI-3 over South America, 2024, with its area mean below (synthetic series): move the slider, or click the chart." credit="Iporã Possantti, data: CHIRPS; chart: synthetic sample data" >}}
2024-01 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-01-en.jpg
2024-04 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-04-en.jpg
2024-05 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-05-en.jpg
2024-06 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-06-en.jpg
2024-09 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-09-en.jpg
2024-12 | https://images.possantti.net/story/animations/chirps-spi3-south-america-2024-12-en.jpg
{{< /timelapse >}}

<p class="sg-subheading"><code>labels="ends"</code> — long series, 28 days</p>

For long series (30-odd frames) the in-between tick labels would be a random-looking subset; `labels="ends"` keeps just the first and last, so the track reads as a range. The ticks still mark every frame. Here the map title names the day, so the image tag is off too.

```text
{{</* timelapse width=60 width_caption=100 labels="ends" tag=false interval=500 */>}}
2024-04-28 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-04-28-en.jpg
...
2024-05-25 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-25-en.jpg
{{</* /timelapse */>}}
```

{{< timelapse width=60 width_caption=100 labels="ends" tag=false interval=500 caption="Daily rain at the gauges and water levels of the Taquari River, Guaíba Lake and Laguna dos Patos, 28 April to 25 May 2024." credit="Iporã Possantti" >}}
2024-04-28 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-04-28-en.jpg
2024-04-29 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-04-29-en.jpg
2024-04-30 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-04-30-en.jpg
2024-05-01 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-01-en.jpg
2024-05-02 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-02-en.jpg
2024-05-03 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-03-en.jpg
2024-05-04 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-04-en.jpg
2024-05-05 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-05-en.jpg
2024-05-06 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-06-en.jpg
2024-05-07 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-07-en.jpg
2024-05-08 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-08-en.jpg
2024-05-09 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-09-en.jpg
2024-05-10 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-10-en.jpg
2024-05-11 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-11-en.jpg
2024-05-12 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-12-en.jpg
2024-05-13 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-13-en.jpg
2024-05-14 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-14-en.jpg
2024-05-15 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-15-en.jpg
2024-05-16 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-16-en.jpg
2024-05-17 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-17-en.jpg
2024-05-18 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-18-en.jpg
2024-05-19 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-19-en.jpg
2024-05-20 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-20-en.jpg
2024-05-21 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-21-en.jpg
2024-05-22 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-22-en.jpg
2024-05-23 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-23-en.jpg
2024-05-24 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-24-en.jpg
2024-05-25 | https://images.possantti.net/story/animations/patos-2024/brh-gauge-rain-stage-lagoa-dos-patos-2024-05-25-en.jpg
{{< /timelapse >}}

## variable

Step through a set of same-size images along a variable instead of time (maps by catchment size, return period, scenario). Same figure, controls and parameters as `timelapse`; only the defaults differ. Both shortcodes are thin wrappers over one engine: `layouts/shortcodes/variable.html` → `layouts/partials/frameslider.html` + `static/js/frameslider.js`. The film-strip button downloads the slider as a GIF: every frame with its tag (and the chart, when there is one) plus the credit, at the play interval; photos on another host need a CORS rule there.

<p class="sg-subheading">Parameters — only where it differs from <code>timelapse</code></p>

| Param     | Default  | Description                                                                                                   |
|-----------|----------|-----------------------------------------------------------------------------------------------------------------|
| `name`    | `Value`  | What the slider varies (e.g. `Catchment area`). Read by screen readers as the slider's name; not shown.        |
| `loop`    | `bounce` | Play loop: `bounce` runs to the last frame and back again; `restart` jumps back to the first. `timelapse` takes the same param with `restart` as default. |
| `gif`     | `low`    | GIF download size, as `timelapse`; the file is `variable.gif`. |
| `spacing` | `even`   | One equal step per frame. `time` is available but only makes sense for date labels.                            |

<p class="sg-subheading"><code>autoplay=true tag=false start=3 interval=600</code> — catchments by size, playing back and forth; no label tag (the map title already names the class), opens on the third class, faster play</p>

`start` (1-based) picks the frame shown on load, for when the first one isn't the most telling; autoplay then runs on from there. `interval` sets the play speed in milliseconds per frame (default `1000`; lower is faster).

Tick labels are the frame labels as written, and any that would overlap a neighbour are hidden (first and last always show). Keep them short, like axis labels: `10k–100k` rather than `10,000–100,000 km²`, with the unit once on the last tick.

```text
{{</* variable name="Catchment area" width=60 autoplay=true tag=false start=3 interval=600 caption="..." credit="..." */>}}
<100      | https://.../ana-gauged-catchments-south-america-0-100-km2-en.jpg
100–1k    | https://.../ana-gauged-catchments-south-america-100-1000-km2-en.jpg
...
>1M km²   | https://.../ana-gauged-catchments-south-america-1000000-plus-km2-en.jpg
{{</* /variable */>}}
```

{{< variable name="Catchment area" width=60 autoplay=true tag=false start=3 interval=600 caption="Catchments of the ANA gauging stations in South America, by drainage area." credit="Iporã Possantti, data: ANA" >}}
<100      | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-0-100-km2-en.jpg
100–1k    | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-100-1000-km2-en.jpg
1k–10k    | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-1000-10000-km2-en.jpg
10k–100k  | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-10000-100000-km2-en.jpg
100k–1M   | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-100000-1000000-km2-en.jpg
>1M km²   | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-1000000-plus-km2-en.jpg
{{< /variable >}}

<p class="sg-subheading">Tall images — width and caption variants</p>

Portrait maps at full width are taller than most screens, so the image and the track can't be seen together. Same frames, three layouts; none autoplay.

```text
{{</* variable width=60 width_caption=100 */>}}
```

{{< variable name="Catchment area" tag=false width=60 width_caption=100 caption="width=60 width_caption=100 — figure at 60%, left-aligned; caption spans the full text column." credit="Iporã Possantti, data: ANA" >}}
<100      | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-0-100-km2-en.jpg
100–1k    | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-100-1000-km2-en.jpg
1k–10k    | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-1000-10000-km2-en.jpg
10k–100k  | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-10000-100000-km2-en.jpg
100k–1M   | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-100000-1000000-km2-en.jpg
>1M km²   | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-1000000-plus-km2-en.jpg
{{< /variable >}}

```text
{{</* variable width=60 align="center" width_caption=100 */>}}
```

{{< variable name="Catchment area" tag=false width=60 align="center" width_caption=100 caption="width=60 align=\"center\" width_caption=100 — figure centred at 60%; caption spans the full text column." credit="Iporã Possantti, data: ANA" >}}
<100      | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-0-100-km2-en.jpg
100–1k    | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-100-1000-km2-en.jpg
1k–10k    | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-1000-10000-km2-en.jpg
10k–100k  | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-10000-100000-km2-en.jpg
100k–1M   | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-100000-1000000-km2-en.jpg
>1M km²   | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-1000000-plus-km2-en.jpg
{{< /variable >}}

```text
{{</* variable */>}}
```

{{< variable name="Catchment area" tag=false caption="Default width (100%) — the largest map, but the track sits below the fold on most laptop screens." credit="Iporã Possantti, data: ANA" >}}
<100      | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-0-100-km2-en.jpg
100–1k    | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-100-1000-km2-en.jpg
1k–10k    | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-1000-10000-km2-en.jpg
10k–100k  | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-10000-100000-km2-en.jpg
100k–1M   | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-100000-1000000-km2-en.jpg
>1M km²   | https://images.possantti.net/story/animations/ana-gauged-catchments-south-america-1000000-plus-km2-en.jpg
{{< /variable >}}


## timeseries

Interactive chart of one record (streamflow, stage, rainfall), or a stack of panels on one shared time axis (rainfall over streamflow, any records compared in parallel), drawn with [ECharts](https://echarts.apache.org/) 5.6 from JSON files: hover readout with units, optional zoom with presets. `layouts/shortcodes/timeseries.html` (and `stack` + `panel`, below) → `layouts/partials/chart-assets.html` (shared with `ensemble`; loaded in the head by `layouts/partials/custom-head.html`, only on pages that use a chart) + `layouts/partials/chart-figure.html` (figure and caption, as `img`).

Data is a JSON array of `[date, value]` pairs, as a page-bundle file next to the page's `index.md` or a URL. A control row sits under every chart: context controls on the left (zoom presets), the Lin | Log switch and the CSV and PNG downloads in the lower-right corner. The CSV holds only the visible zoom window. The sample data on this page is synthetic.

Colours come from the `--chart-*` variables in `static/css/custom.css` (data in the brand accent, warm panel like the code blocks) and follow the dark/light toggle; chart text is Source Sans 3. Control labels and month names follow the page language (i18n `chart.*`).

<p class="sg-subheading">Parameters</p>

| Param         | Default   | Description                                                                                         |
|---------------|-----------|-------------------------------------------------------------------------------------------------------|
| `src`         | required  | Page-bundle file or URL. `[[date, value], ...]`. Several records in one plot: a comma list (`src="a.json, b.json"`), one line each, with a legend above the chart (click to highlight a line, the others turn pale grey; the reset button, first in the control row, clears it and goes back to the opening window) and one hover row each that has a value that day. A stack takes it from its panels instead. |
| `labels`      | none      | With several `src`: their names, comma list in the same order (legend, hover box, CSV columns).        |
| `type`        | `line`    | `line` \| `bar`.                                                                                       |
| `ytitle`      | none      | Y-axis title, shown as "ytitle (units)".                                                              |
| `units`       | none      | Units for the Y-axis title and the hover readout; leave out or `false` for dimensionless series.      |
| `zoom`        | `false`   | Slider under the chart plus wheel/pinch zoom, bound to every panel.                                   |
| `presets`     | none      | Only with `zoom`: comma list of `all` or `<n>d`, `<n>m`, `<n>y`, counted back from the last date.    |
| `open`        | whole record | With `zoom`: the window shown first — `last <n><d\|m\|y>` (the most recent) or `first <n><d\|m\|y>`, e.g. `open="last 10y"`. |
| `scale`       | `linear`  | Starting Y axis: `linear` \| `log`. In a stack: line panels without their own `scale`; bars stay linear. Log drops zeros. |
| `scaleswitch` | `true`    | `false` hides Lin \| Log and fixes the axis at `scale`.                                               |
| `logmin`      | auto      | Bottom of the Y axis in log scale, e.g. `0.1`. Default: the power of ten under the smallest positive value, so zero flows don't break the axis. |
| `download`    | `true`    | `false` hides the CSV download.                                                                       |
| `png`         | `true`    | `false` hides the PNG (image) download.                                                               |
| `color`       | accent    | Line colour, plain hex or rgb (ECharts can't read CSS `light-dark()`); with several `src`, a comma list of plain hex or `--chart-*` names, which follow dark mode (an empty slot keeps the default: `color=", --chart-navy"`). Default: the site accent, then `--chart-series2`…`4` for the next lines: logo colours, moss, indigo and olive (khaki, lavender and sand in dark mode). |
| `fill`        | `0.12`    | Area opacity under the line; `0` by default with several `src` (fills would overlap).                  |
| `height`      | `380px`   | Chart height (one record; a stack's height is the sum of its panels).                                 |
| `name`        | `series`  | Download file name (CSV, PNG).                                                                        |
| `follow`      | none      | `id` of a timelapse elsewhere on the page: a marker on the line jumps to the date of the frame shown; a click on the chart jumps the slider. For photos and chart in one figure, use the timelapse's `series` instead. |
| `title`, `title_sep`, `caption`, `credit`, `width`, `align`, `width_caption`, `align_caption` | as `img` | Same behaviour and defaults as `img` (`width` 100%). The caption is also the chart's screen-reader label. |

<p class="sg-subheading">Stacked panels — <code>stack</code> + <code>panel</code></p>

`layouts/shortcodes/stack.html` + `layouts/shortcodes/panel.html`, same chart code as `timeseries` (`layouts/partials/timeseries-chart.html`). Put one `panel` per record between `{{</* stack */>}}` and `{{</* /stack */>}}`, top to bottom; `stack` takes the chart params of `timeseries` (`zoom`, `presets`, `scale`, `download`, `png`, `name`, caption…). Panels share the time axis, the zoom and the hover box, and each gets its own date labels. Heights are fixed in px: the chart is their sum, plus 20px at the top, 30px between panels and the bottom labels (or the zoom slider). When that is taller than 85% of the screen, every panel shrinks in proportion, never below 60px. Titles sit inside each panel, top left, so they read at any height. Three or four panels read well; beyond that, use separate charts. The CSV gets one column per panel, named after its title.

| Param         | Default   | Description                                                                                         |
|---------------|-----------|-------------------------------------------------------------------------------------------------------|
| `src`         | required  | Page-bundle file or URL. `[[date, value], ...]`; a comma list (+ `labels`) for several lines in the panel. |
| `type`        | `line`    | `line` \| `bar`.                                                                                       |
| `height`      | 200 / 70  | Panel height in px (the plot area): 200 for a line, 70 for bars.                                      |
| `ytitle`, `units` | none  | Title "ytitle (units)"; the units also follow the value in the hover box. `units=false` for none.     |
| `scale`       | none      | `linear` \| `log` fixes this panel. None: a line follows the Lin \| Log switch, bars stay linear.     |
| `logmin`, `color`, `fill` | as `timeseries` | Per panel; bars default to `--chart-bar` (lilac).                                      |

<p class="sg-subheading">Default — hover readout only</p>

```text
{{</* timeseries src="flow.json" ytitle="Streamflow" units="m³/s" name="flow" caption="..." credit="..." */>}}
```

{{< timeseries src="flow.json" ytitle="Streamflow" units="m³/s" name="flow" caption="Daily streamflow, 2019–2024." credit="Synthetic sample data" >}}

<p class="sg-subheading"><code>zoom=true presets="all,1y,90d"</code> — slider, wheel/pinch and preset windows</p>

```text
{{</* timeseries src="flow.json" ytitle="Streamflow" units="m³/s" zoom=true presets="all,1y,90d" caption="..." credit="..." */>}}
```

{{< timeseries src="flow.json" ytitle="Streamflow" units="m³/s" zoom=true presets="all,1y,90d" caption="Daily streamflow; drag the slider or pick a window." credit="Synthetic sample data" >}}

<p class="sg-subheading">Several records in one plot — <code>src="a.json, b.json" labels="..."</code>, opening on the last year</p>

```text
{{</* timeseries src="flow.json, flow-upstream.json" labels="Outlet, Upstream" ytitle="Streamflow" units="m³/s" zoom=true open="last 1y" presets="all,1y,90d" caption="..." credit="..." */>}}
```

{{< timeseries src="flow.json, flow-upstream.json" labels="Outlet, Upstream" ytitle="Streamflow" units="m³/s" zoom=true open="last 1y" presets="all,1y,90d" name="flow-two-gauges" caption="Daily streamflow at two gauges on one river: the upstream floods arrive two days earlier and smaller. Click a legend entry to highlight its line; the reset button, lower left, brings all back." credit="Synthetic sample data" >}}

<p class="sg-subheading">Two panels — rainfall bars over streamflow, one zoom for both</p>

```text
{{</* stack zoom=true presets="all,2y,6m,30d" name="flow_rain" caption="..." credit="..." */>}}
  {{</* panel src="rain.json" type=bar height=70 ytitle="Rainfall" units="mm" */>}}
  {{</* panel src="flow.json" height=260 ytitle="Streamflow" units="m³/s" */>}}
{{</* /stack */>}}
```

{{< stack zoom=true presets="all,2y,6m,30d" name="flow_rain" caption="Daily rainfall and streamflow." credit="Synthetic sample data" >}}
  {{< panel src="rain.json" type=bar height=70 ytitle="Rainfall" units="mm" >}}
  {{< panel src="flow.json" height=260 ytitle="Streamflow" units="m³/s" >}}
{{< /stack >}}

<p class="sg-subheading">Three panels — rainfall, streamflow on a log axis, stage</p>

```text
{{</* stack zoom=true name="rain_flow_stage" caption="..." credit="..." */>}}
  {{</* panel src="rain.json" type=bar height=70 ytitle="Rainfall" units="mm" */>}}
  {{</* panel src="flow.json" height=180 ytitle="Streamflow" units="m³/s" scale=log */>}}
  {{</* panel src="stage.json" height=120 ytitle="Stage" units="m" */>}}
{{</* /stack */>}}
```

{{< stack zoom=true name="rain_flow_stage" caption="Daily rainfall, streamflow (fixed log axis) and stage; the switch moves the stage panel only." credit="Synthetic sample data" >}}
  {{< panel src="rain.json" type=bar height=70 ytitle="Rainfall" units="mm" >}}
  {{< panel src="flow.json" height=180 ytitle="Streamflow" units="m³/s" scale=log >}}
  {{< panel src="stage.json" height=120 ytitle="Stage" units="m" >}}
{{< /stack >}}

<p class="sg-subheading"><code>scale=log scaleswitch=false</code> — fixed log axis, no switch</p>

```text
{{</* timeseries src="flow.json" ytitle="Streamflow" units="m³/s" scale=log scaleswitch=false caption="..." credit="..." */>}}
```

{{< timeseries src="flow.json" ytitle="Streamflow" units="m³/s" scale=log scaleswitch=false caption="Daily streamflow on a log axis." credit="Synthetic sample data" >}}

## ensemble

Many records on one chart, compared: every series in grey, one highlighted in colour. Hover a line to light it up and see its name; click to make it the highlight (Reset brings back the default). No zoom: an ensemble always shows the full picture. `layouts/shortcodes/ensemble.html` → `layouts/partials/chart-assets.html` + `chart-figure.html` (shared with `timeseries`).

Data is either a named-series object, `{ "meta": { "ytitle", "units" }, "series": { "name": [[date, value], ...] } }`, or, with `fold=year`, plain `[date, value]` arrays cut into calendar years: one record, or several (`src="a.json, b.json"` with `labels`), whose lines are then named "year label", e.g. "2024 Catsul". The central line is the point-by-point median or mean of the complete series: either beside a highlighted series (dashed, `center`), or itself the highlight (`highlight="mean"`, every series grey). The CSV download is a wide table, one column per series, plus the central line.

<p class="sg-subheading">Parameters</p>

| Param         | Default        | Description                                                                                         |
|---------------|----------------|-------------------------------------------------------------------------------------------------------|
| `src`         | required       | Named-series object, or a plain array with `fold=year`; with `fold=year`, a comma list folds several records. |
| `labels`      | A, B…          | With several `src`: the records' names, comma list in the same order; lines read "2024 Catsul".        |
| `fold`        | none           | `year`: cut each record into calendar years on a common year; 29 Feb is dropped.                      |
| `smooth`      | `1`            | Trailing mean over this many points, applied before folding.                                          |
| `highlight`   | last series    | Line drawn in colour: a series name (`"2023"`, `"2024 Catsul"`), or `median` \| `mean` for the central line (no series highlighted). Default: the latest year. |
| `center`      | none           | `median` \| `mean`: a dashed central line beside the highlighted series, leaving it out. `median=true` still works, as `center=median`. |
| `ytitle`      | from `meta`    | Y-axis title; the call wins over `meta`.                                                              |
| `units`       | from `meta`    | Units for the Y-axis title.                                                                           |
| `scale`, `scaleswitch`, `download`, `png`, `logmin` | as `timeseries` |                                                                           |
| `color`       | accent         | Highlight colour, plain hex or rgb. Default: the site accent.                                          |
| `height`      | `440px`        | Chart height.                                                                                         |
| `legend`      | `left`         | `left` \| `right`: corner of the legend, at the top inside the plot; `right` when an early-year peak hides under it. |
| `name`        | `ensemble`     | CSV file name.                                                                                        |
| `title`, `caption`, `credit`, `width`, … | as `img` | Same as `timeseries`.                                                                    |

<p class="sg-subheading"><code>highlight="Station 17"</code> — 50 named monthly series</p>

```text
{{</* ensemble src="rivers.json" highlight="Station 17" name="rivers" caption="..." credit="..." */>}}
```

{{< ensemble src="rivers.json" highlight="Station 17" name="rivers" caption="Monthly runoff at 50 stations; Station 17 highlighted." credit="Synthetic sample data" >}}

<p class="sg-subheading"><code>fold=year smooth=7 median=true</code> — one 31-year record as seasonal curves, current year against the median</p>

```text
{{</* ensemble src="flow-long.json" fold=year smooth=7 median=true ytitle="7-day mean streamflow" units="m³/s" name="seasonal" caption="..." credit="..." */>}}
```

{{< ensemble src="flow-long.json" fold=year smooth=7 median=true ytitle="7-day mean streamflow" units="m³/s" name="seasonal" caption="31 years of streamflow, one curve per year; the latest year, 2026, highlighted against the median." credit="Synthetic sample data" >}}

<p class="sg-subheading"><code>src="a.json, b.json" labels="..." highlight="mean"</code> — two records folded together, the mean in colour</p>

```text
{{</* ensemble src="flow.json, flow-upstream.json" labels="Outlet, Upstream" fold=year smooth=7 highlight="mean" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-two-gauges" caption="..." credit="..." */>}}
```

{{< ensemble src="flow.json, flow-upstream.json" labels="Outlet, Upstream" fold=year smooth=7 highlight="mean" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-two-gauges" caption="Six years at two gauges, one curve per year and gauge (hover to read e.g. “2021 Upstream”); the mean of all complete years in colour." credit="Synthetic sample data" >}}


## seasonal

The usual year of a record, as a time series: each record is cut into calendar years on a common year, and every day (or month) gets its mean, or median, as a line, with the spread of the years as shaded bands, the middle half darker and most years lighter. No spaghetti: hover anywhere for that day's numbers. Years can be drawn on top, to compare them with the usual range. `layouts/shortcodes/seasonal.html` → `layouts/partials/chart-assets.html` + `chart-figure.html` (shared with `timeseries` and `ensemble`).

Data is the same as `ensemble` with `fold=year`: plain `[date, value]` arrays, daily or monthly, one record or several (`src="a.json, b.json"` with `labels`). Several records are pooled: every year of every record is one sample. Monthly points sit in the middle of their month. Highlighted years (a comma list) are left out of the line and bands, so they are compared with the other years. The hover box rounds values to the data's size and counts the years at that day. The CSV has one row per day (`MM-DD`) or month (`MM`): years, the line, every band edge, the highlighted years. Linear axis only (the bands are stacked areas), no zoom.

<p class="sg-subheading">Parameters</p>

| Param         | Default        | Description                                                                                         |
|---------------|----------------|-------------------------------------------------------------------------------------------------------|
| `src`         | required       | `[[date, value], ...]`, daily or monthly; a comma list pools several records.                         |
| `labels`      | A, B…          | With several `src`: the records' names, comma list in the same order; they name a year for `highlight` ("2024 Catsul"). |
| `smooth`      | `1`            | Trailing mean over this many points, applied before folding.                                          |
| `center`      | `mean`         | `mean` \| `median`: the line.                                                                          |
| `bands`       | `"10-90, 25-75"` | Percentile bands, comma list of low-high pairs, widest first (lighter to darker). `none`: the line alone. |
| `type`        | `band`         | `band` \| `bar`. `bar`: one bar per month (or day) at the mean / median, whiskers over the innermost band (the IQR, 25–75, by default); reads better for totals such as monthly rainfall. The CSV still has every band. |
| `highlight`   | none           | Years on top, comma list: `"2026, 2024"`, or `"2026 Catsul, 2023 Ponta dos Coatis"` with several records. Colours `--chart-series2`…`4` in order (logo moss, indigo, olive; khaki, lavender, sand in dark mode). Up to three read well. |
| `ytitle`, `units` | none       | Y-axis title "ytitle (units)"; the units also follow the hover values.                                |
| `download`, `png` | `true`     | `false` hides the CSV / PNG download.                                                                 |
| `color`       | accent         | Line and band colour, plain hex or rgb, or a `--chart-*` name that follows dark mode (`color="--chart-bar"`: the rainfall lilac). |
| `linecolor`   | `color`        | The line alone, when it should be stronger than the bands (`linecolor="--chart-bar-deep"`).          |
| `hlnames`     | `highlight`    | Names of the highlighted years in the legend and hover box (`highlight="2026 Catsul" hlnames="2026"`); the CSV keeps the full names. |
| `hlcolor`     | series 2–4     | Highlighted years' colours, comma list in their order (`hlcolor="--chart-navy"`).                     |
| `height`      | `400px`        | Chart height.                                                                                         |
| `name`        | `seasonal`     | Download file name (CSV, PNG).                                                                        |
| `title`, `caption`, `credit`, `width`, … | as `img` | Same as `timeseries`.                                                                    |

<p class="sg-subheading"><code>smooth=7 highlight="2026, 2010"</code> — 31 years of daily streamflow, two years against the usual range</p>

```text
{{</* seasonal src="flow-long.json" smooth=7 highlight="2026, 2010" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-band" caption="..." credit="..." */>}}
```

{{< seasonal src="flow-long.json" smooth=7 highlight="2026, 2010" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-band" caption="31 years of streamflow as the usual year: the mean, the middle half of the years (darker) and most years (10–90%, lighter); 2026 and 2010 on top." credit="Synthetic sample data" >}}

<p class="sg-subheading"><code>src="a.json, b.json" labels="..." center=median bands="25-75"</code> — two records pooled, the median and one band</p>

```text
{{</* seasonal src="flow.json, flow-upstream.json" labels="Outlet, Upstream" smooth=7 center=median bands="25-75" ytitle="7-day mean streamflow" units="m³/s" caption="..." credit="..." */>}}
```

{{< seasonal src="flow.json, flow-upstream.json" labels="Outlet, Upstream" smooth=7 center=median bands="25-75" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-two-gauges" caption="Six years at two gauges, pooled: the median and the middle half of the years." credit="Synthetic sample data" >}}

<p class="sg-subheading"><code>type=bar</code> — monthly rainfall, the mean as bars and the IQR as whiskers</p>

```text
{{</* seasonal src="rain-monthly.json" type=bar color="--chart-bar" linecolor="--chart-bar-deep" ytitle="Monthly rainfall" units="mm" caption="..." credit="..." */>}}
```

{{< seasonal src="rain-monthly.json" type=bar color="--chart-bar" linecolor="--chart-bar-deep" ytitle="Monthly rainfall" units="mm" name="seasonal-rain-bars" caption="Six years of monthly rainfall as the usual year: the mean of each month as a bar, the middle half of the years (25–75%) as whiskers." credit="Synthetic sample data" >}}


## scatter

Pairs of values as dots, in groups compared by colour: catchments of different regions, seasons, gauges. Hover a dot for its readout (its label, or its group, then x and y with units). Click a group, in the legend or on any of its dots, to highlight it: the other groups turn grey; click it again to clear, or Reset (lower left) to go back to the default. An optional 1:1 line for comparing two measures of the same thing. No zoom: the cloud is the message. Very large clouds (simulations, pixels) are better as images. `layouts/shortcodes/scatter.html` → `layouts/partials/chart-assets.html` + `chart-figure.html` (shared with the other charts).

Data: `{"meta": {"xtitle", "xunits", "ytitle", "yunits"}, "groups": {"South": [[x, y, "label"], ...], ...}}`, or a plain `[[x, y], ...]` array for one ungrouped cloud; the label is optional. A comma list of files makes one group per plain array (named by `labels`). Dots shrink and fade as the cloud fills (8 px at 0.85 up to 300 dots, 6 px at 0.6 up to 3000, then 4 px at 0.35), so a dense cloud reads as density. The Lin | Log switch sets both axes; log leaves out dots at or below zero. For one skewed variable, log-transform it in the data and say so in the axis title. The CSV has one row per dot: group, label, x, y.

<p class="sg-subheading">Parameters</p>

| Param         | Default        | Description                                                                                         |
|---------------|----------------|-------------------------------------------------------------------------------------------------------|
| `src`         | required       | Groups file or plain `[[x, y, "label"], ...]` array; a comma list of files.                          |
| `labels`      | A, B…          | With several `src`: names of the plain-array groups, comma list in the same order.                    |
| `xtitle`, `xunits`, `ytitle`, `yunits` | meta | Axis titles "title (units)"; the units also follow the readout values. The call wins over meta. |
| `highlight`   | none           | Group in colour, the others in grey. None: every group in colour.                                    |
| `color`       | palette        | Group colours, comma list in group order; an empty slot keeps the palette. A `--chart-*` name follows dark mode. Palette: accent, `--chart-series2`…`4`, `--chart-bar`, `--chart-hot`. |
| `size`        | by count       | Dot diameter in px.                                                                                   |
| `opacity`     | by count       | Dot opacity, 0–1.                                                                                     |
| `ref`         | none           | `1:1`: a reference line where y = x; both axes then share one range, so it runs at 45°.              |
| `refcolor`    | axis colour    | Reference line colour, plain hex or a `--chart-*` name.                                              |
| `refstyle`    | `dashed`       | `dashed` \| `solid` \| `dotted`.                                                                       |
| `refwidth`    | `1.2`          | Reference line width in px.                                                                           |
| `scale`       | `linear`       | `linear` \| `log`, both axes.                                                                          |
| `scaleswitch`, `download`, `png` | `true` | `false` hides the Lin \| Log switch / the CSV / the PNG download.                              |
| `height`      | `440px`        | Chart height.                                                                                         |
| `name`        | `scatter`      | Download file name (CSV, PNG).                                                                        |
| `title`, `caption`, `credit`, `width`, … | as `img` | Same as `timeseries`.                                                                    |

<p class="sg-subheading"><code>scale=log</code> — 45 catchments in three regions, every group in colour</p>

```text
{{</* scatter src="scatter-catchments.json" scale=log caption="..." credit="..." */>}}
```

{{< scatter src="scatter-catchments.json" scale=log name="scatter-catchments" caption="Mean flow against catchment area at 45 gauges in three regions: the same power law, a different runoff per square kilometre in each region." credit="Synthetic sample data" >}}

<p class="sg-subheading"><code>highlight="South"</code> — one group against the rest</p>

```text
{{</* scatter src="scatter-catchments.json" scale=log highlight="South" caption="..." credit="..." */>}}
```

{{< scatter src="scatter-catchments.json" scale=log highlight="South" name="scatter-catchments-south" caption="The southern catchments against the others. Click another region to compare it." credit="Synthetic sample data" >}}

<p class="sg-subheading"><code>ref="1:1" highlight="Winter (JJA)"</code> — 3653 daily pairs, two gauges, by season</p>

```text
{{</* scatter src="scatter-levels.json" ref="1:1" highlight="Winter (JJA)" caption="..." credit="..." */>}}
```

{{< scatter src="scatter-levels.json" ref="1:1" highlight="Winter (JJA)" name="scatter-levels" caption="Ten years of daily water level at two gauges: gauge B reads about 0.1 m above gauge A, a little more in summer; winter in colour." credit="Synthetic sample data" >}}

<p class="sg-subheading">Plain array, 15 000 dots — the edge of what a scatter should carry</p>

```text
{{</* scatter src="scatter-cloud.json" scale=log xtitle="Variable X" ytitle="Variable Y" caption="..." credit="..." */>}}
```

{{< scatter src="scatter-cloud.json" scale=log xtitle="Variable X" ytitle="Variable Y" name="scatter-cloud" caption="15 000 pairs from a long-tailed distribution, no groups, no labels: the dots fade so the cloud reads as density." credit="Synthetic sample data" >}}


## scatter3d

Three variables as dots in a box the reader can turn, in groups compared by colour: the 3D sibling of `scatter`. Drag to rotate, Shift + drag to move the box. The buttons under the chart go to the opening angle (3D) or square-on to two of the axes (XY, XZ, YZ), and Reset restores the opening angle and highlight. Hover a dot for its readout; click a group, in the legend or on any of its dots, to highlight it. On a phone, a sideways drag rotates and an up-down swipe scrolls the page. No zoom and no log scale for now. `layouts/shortcodes/scatter3d.html` → `layouts/partials/chart-assets.html` + `chart-figure.html`; no 3D library: the dots are projected and painted in the shortcode, inside an ECharts chart (box, legend, readout).

Data: as in `scatter`, with a third value: `{"meta": {"xtitle", "xunits", "ytitle", "yunits", "ztitle", "zunits"}, "groups": {"South": [[x, y, z, "label"], ...], ...}}`, or a plain `[[x, y, z], ...]` array. Tested to 20 000 dots, where it still turns but less smoothly; mind the file size too (5570 labelled dots are 200 KB).

<p class="sg-subheading">Parameters</p>

| Param         | Default        | Description                                                                                         |
|---------------|----------------|-------------------------------------------------------------------------------------------------------|
| `src`         | required       | Groups file or plain `[[x, y, z, "label"], ...]` array; a comma list of files.                       |
| `view`        | `30,25`        | Opening angle: `"turn,tilt"` in degrees (`0,0` faces XZ, tilt 90 looks straight down), or `xy` \| `xz` \| `yz`. |
| `spin`        | `false`        | Slow rotation until the reader steps in: `true` (6° per second) or a speed, negative for the other way. Pauses under the mouse and off screen; a drag, tap or button stops it, Reset starts it again. Off under reduced motion. |
| `xtitle`, `xunits`, `ytitle`, `yunits`, `ztitle`, `zunits` | meta | Axis titles and units. The call wins over meta.            |
| `labels`, `highlight`, `color`, `size`, `opacity` | as `scatter` | Same as `scatter`.                                                    |
| `download`, `png` | `true`     | `false` hides the CSV / the PNG download. The PNG keeps the current angle.                           |
| `height`      | `480px`        | Largest chart height; a narrow chart (phones) gets shorter to fit the box.                            |
| `name`        | `scatter3d`    | Download file name (CSV, PNG).                                                                        |
| `title`, `caption`, `credit`, `width`, … | as `img` | Same as `timeseries`.                                                                    |

<p class="sg-subheading"><code>spin=true</code> — 180 catchments in three climates, default angle, turning slowly at first</p>

```text
{{</* scatter3d src="scatter3d-catchments.json" spin=true caption="..." credit="..." */>}}
```

{{< scatter3d src="scatter3d-catchments.json" spin=true name="scatter3d-catchments" caption="Rain, potential evapotranspiration and runoff at 180 catchments in three climates. Drag to turn the box: the dots lie on one curved sheet, the water balance." credit="Synthetic sample data" >}}

<p class="sg-subheading">5570 dots, one per municipality in Brazil — a large cloud</p>

```text
{{</* scatter3d src="https://data.possantti.net/blog/guide/scatter3d-municipalities.json" view="-35,20" caption="..." credit="..." */>}}
```

{{< scatter3d src="https://data.possantti.net/blog/guide/scatter3d-municipalities.json" view="-35,20" name="scatter3d-municipalities" caption="As many dots as Brazil has municipalities, in its five regions; the values are invented. Click a region to bring it out of the cloud." credit="Synthetic sample data" >}}

<p class="sg-subheading">Plain array, 20 000 dots — the edge case</p>

```text
{{</* scatter3d src="https://data.possantti.net/blog/guide/scatter3d-lorenz.json" view="35,15" xtitle="X" ytitle="Y" ztitle="Z" caption="..." credit="..." */>}}
```

{{< scatter3d src="https://data.possantti.net/blog/guide/scatter3d-lorenz.json" view="35,15" xtitle="X" ytitle="Y" ztitle="Z" name="scatter3d-lorenz" caption="20 000 states of the Lorenz system, a simple model of convection: two wings that only separate from some angles." credit="Computed from the Lorenz equations" >}}


## Equations

Math is rendered by [KaTeX](https://katex.org/) 0.16.9, loaded from a CDN by
`layouts/partials/helpers/katex.html` and switched on for every page by
`math = true` under `[params]` in `hugo.toml`. Nothing needs enabling per
page. Rendering happens in the browser on load, so the page source keeps the
LaTeX verbatim.

<p class="sg-subheading">Delimiters</p>

| Syntax | Mode | Renders as |
|---|---|---|
| `$ ... $` | inline | flows inside the sentence |
| `$$ ... $$` | display | its own centred block |

These two are the only delimiters wired up. `\( ... \)` and
`\[ ... \]` are **not** configured and would print literally.
The KaTeX delimiter list and the Goldmark passthrough delimiters in
`hugo.toml` have to agree, so adding a pair means editing both.

<p class="sg-subheading">Inline</p>

```text
The index $HAND_i = z_i - z_d$ gives the height of cell $i$ above its
nearest drainage $d$.
```

The index $HAND_i = z_i - z_d$ gives the height of cell $i$ above its nearest
drainage $d$.

<p class="sg-subheading">Display</p>

```text
$$
Q = \frac{1}{n} A R_h^{2/3} S^{1/2}
$$
```

$$
Q = \frac{1}{n} A R_h^{2/3} S^{1/2}
$$

<p class="sg-subheading">Multi-line, aligned</p>

The `\\` row separator works, but only because
`[markup.goldmark.extensions.passthrough]` is enabled in `hugo.toml`. Without
it, Goldmark parses the markdown inside the delimiters before KaTeX ever sees
it and turns `\\` into a `<br>`, which makes KaTeX throw a parse
error instead of rendering.

```text
$$
\begin{aligned}
P &= E + Q + \Delta S \\
Q &= Q_s + Q_b
\end{aligned}
$$
```

$$
\begin{aligned}
P &= E + Q + \Delta S \\
Q &= Q_s + Q_b
\end{aligned}
$$

<p class="sg-subheading">Gotchas</p>

- **Two bare `$` in one paragraph become math.** KaTeX scans text nodes for
  delimiter pairs, so prose like "costs `$5` and `$10`" would be read as one
  math span if those amounts were not in backticks, swallowing the words
  between them. A backslash does not help: Goldmark strips it and leaves a
  bare `$` behind. Backticks do work — KaTeX skips `code` and `pre` elements,
  which is also why the source blocks on this page render as text rather than
  as equations.
- **Subscripts never needed escaping.** `$x_a + y_b$` is safe even without
  passthrough, because CommonMark does not apply `_` emphasis inside a word.
- **`*` inside math does need passthrough.** Unspaced `$a*b*c$` would
  otherwise come out as `$a<em>b</em>c$`.

## YouTube videos

Hugo's own built-in shortcode — there is no project override. It is
documented here because the parameter names are easy to forget. The video id
is the `v=` value from the watch URL.

It gives a bare responsive iframe and nothing else. For a video that is a
figure in a post — with a caption, credit and a width — use the
[`ytvideo`](#ytvideo) shortcode below instead.

<p class="sg-subheading">Parameters</p>

| Param | Default | Description |
|---|---|---|
| `id` | — | Video id. Required. May be passed positionally as the first argument. |
| `title` | `YouTube video` | `title` attribute on the iframe. Worth setting for accessibility. |
| `start` | `0` | Start offset in seconds. |
| `end` | `0` | Stop offset in seconds; `0` plays to the end. |
| `autoplay` | `0` | `1` autoplays. Browsers block this unless `mute=1`. |
| `mute` | `0` | `1` starts muted. |
| `loop` | `0` | `1` loops. |
| `controls` | `1` | `0` hides the player controls. |
| `loading` | `eager` | Pass `lazy` for videos far down a long page. |
| `class` | — | Class for the wrapper `div`. See the gotcha below. |

<p class="sg-subheading">Default — positional id</p>

```text
{{</* youtube dC8I9PD8V5A */>}}
```

{{< youtube dC8I9PD8V5A >}}

<p class="sg-subheading">Named parameters</p>

```text
{{</* youtube id="dC8I9PD8V5A" start="30" title="Beven on reading papers" loading="lazy" */>}}
```

{{< youtube id="dC8I9PD8V5A" start="30" title="Beven on reading papers" loading="lazy" >}}

<p class="sg-subheading">Gotcha: <code>class</code> drops the responsive wrapper</p>

By default the shortcode wraps the iframe in a `div` carrying an inline
`padding-bottom: 56.25%` style, which is what keeps the video 16:9 and
full-width on mobile. Passing `class` **replaces** that inline style rather
than adding to it, so the video collapses to zero height unless the class
supplies its own aspect ratio. Leave `class` alone unless you are also
writing the CSS for it.

## ytvideo

YouTube embed wrapped in the same figure block as `img` — caption, credit,
width, alignment. Use it whenever a video is a figure in the flow of a post;
the built-in `youtube` shortcode above gives a bare iframe with none of that.
`layouts/shortcodes/ytvideo.html` → `layouts/partials/ytvideo.html`.

<p class="sg-subheading">Parameters</p>

| Param | Default | Description |
|---|---|---|
| `id` | — | Video id, or any URL it can be read from: `watch?v=ID`, `youtu.be/ID`, `/embed/ID`. Required. |
| `title` | the `caption`, else `YouTube video` | `title` on the iframe, which is what screen readers announce. |
| `start` | — | Start offset in seconds. |
| `ratio` | `16/9` | Aspect ratio as `W/H`. `4/3` for older footage, `9/16` for a vertical clip. |
| `loading` | `lazy` | `lazy` \| `eager`. Defaults to lazy, unlike the built-in shortcode, since these sit in long posts. |
| `caption` | `""` | Caption text. Same behaviour as `img`. |
| `credit` | `""` → italic "Undefined" | Same normalization as `img`: any existing `(c)`/`©` is stripped; output is always prefixed with a single `©`. |
| `width` | `100%` | Player width. Bare numbers are percent (`width=80` == `"80%"`); other CSS units pass through. Note `img` defaults to `70%` — pass `width=70` to match it. Desktop only: at ≤768px the figure always spans the full column. |
| `align` | `left` | Same as `img`: `left` \| `center` \| `right`. |
| `width_caption` | mirrors `width` | Same as `img`. Pass `100` for the full text column regardless of player width. |
| `align_caption` | `left` | Same as `img`: `left` (ragged-right) \| `center` \| `right`. |

<p class="sg-subheading">Default</p>

```text
{{</* ytvideo id="dC8I9PD8V5A" caption="..." credit="..." */>}}
```

{{< ytvideo id="dC8I9PD8V5A" caption="Keith Beven and Jeffrey McDonnell in conversation." credit="The Global Institute for Water Security" >}}

<p class="sg-subheading">Accepts a full URL, not just an id</p>

All three of these resolve to the same video, so a link pasted straight from
the browser works:

```text
{{</* ytvideo id="dC8I9PD8V5A" */>}}
{{</* ytvideo id="https://www.youtube.com/watch?v=dC8I9PD8V5A&ab_channel=X" */>}}
{{</* ytvideo id="https://youtu.be/dC8I9PD8V5A" */>}}
```

<p class="sg-subheading"><code>width=40</code> and <code>align="center"</code></p>

```text
{{</* ytvideo id="..." width=40 align="center" caption="..." */>}}
```

{{< ytvideo id="dC8I9PD8V5A" width=40 align="center" caption="width=40 align=\"center\" — the caption box mirrors the player width by default." >}}

<p class="sg-subheading"><code>width_caption=100</code> — caption ignores player width</p>

```text
{{</* ytvideo id="..." width=40 width_caption=100 caption="..." */>}}
```

{{< ytvideo id="dC8I9PD8V5A" width=40 width_caption=100 caption="Same 40% player, but width_caption=100 forces the caption to span the full text column instead of mirroring it." >}}

<p class="sg-subheading"><code>ratio</code> and <code>start</code></p>

```text
{{</* ytvideo id="..." ratio="4/3" start="30" caption="..." */>}}
```

{{< ytvideo id="dC8I9PD8V5A" ratio="4/3" width=60 start="30" caption="ratio=\"4/3\" boxes the player for older footage; start=\"30\" opens 30 seconds in." >}}

<p class="sg-subheading">Credit normalization — identical to <code>img</code></p>

An empty/missing credit falls back to italic "Undefined"; an existing `(c)`
or `©` in the string is stripped before the single `©` prefix is added.

```text
{{</* ytvideo id="..." caption="Credit with a redundant (c)" credit="(c) Jane Doe" */>}}
```

{{< ytvideo id="dC8I9PD8V5A" width=40 caption="Credit with a redundant (c)" credit="(c) Jane Doe" >}}

## Code blocks

Fenced blocks are highlighted by Hugo's built-in Chroma. `hugo.toml` sets
`markup.highlight.noClasses = false`, so Chroma emits CSS classes instead of
inline colours, and the palette lives in `assets/code-highlight.css` —
catppuccin-latte for light, catppuccin-frappe for dark. That file's header
comment carries the `hugo gen chromastyles` commands to regenerate it.

<p class="sg-subheading">Basic — the language tag sets the lexer</p>

Put the language right after the opening fence. **Omit it and there is no
highlighting at all** — just a plain `<pre>` with no `chroma` class.

````text
```python
def hand(dem, drainage):
    return dem - drainage
```
````

```python
def hand(dem, drainage):
    """Height above nearest drainage."""
    return dem - drainage
```

<p class="sg-subheading">Options</p>

Options go in braces after the language, comma-separated.

| Option | Example | Effect |
|---|---|---|
| `linenos` | `linenos=true` | Line numbers in a side table (`table` behaves the same as `true`). |
| `linenos=inline` | `linenos=inline` | Line numbers inline, so they are selected along with the code. |
| `hl_lines` | `hl_lines=[2,"4-6"]` | Highlight lines. Single numbers and `"from-to"` ranges both work. |
| `linenostart` | `linenostart=10` | Number the first line as 10 — useful when quoting an excerpt. |

<p class="sg-subheading"><code>linenos</code> with <code>hl_lines</code></p>

````text
```python {linenos=true, hl_lines=["2-3"]}
def exposure_curve(hand, addresses):
    levels = classify(hand)
    counts = tally(addresses, levels)
    return counts.cumsum()
```
````

```python {linenos=true, hl_lines=["2-3"]}
def exposure_curve(hand, addresses):
    levels = classify(hand)
    counts = tally(addresses, levels)
    return counts.cumsum()
```

<p class="sg-subheading"><code>linenostart</code> — an excerpt keeping its real line numbers</p>

````text
```python {linenos=true, linenostart=142}
for cell in basin:
    yield cell.elevation - cell.drainage
```
````

```python {linenos=true, linenostart=142}
for cell in basin:
    yield cell.elevation - cell.drainage
```

<p class="sg-subheading">Nesting fences</p>

Each source example above is wrapped in a **four**-backtick fence, because
the block it shows uses three. A three-backtick wrapper would be closed by
the inner fence instead of its own, silently shifting the rest of the page.

<p class="sg-subheading">Showing shortcode source without running it</p>

Every block on this page that displays shortcode source uses the comment form
of the delimiters, `{{</*` and `*/>}}`, which Hugo prints instead of
executing. Without it the example would render the shortcode a second time.
