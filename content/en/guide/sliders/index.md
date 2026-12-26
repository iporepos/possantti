---
title: "Sliders"
description: "Step through images by date or by any other variable."
group: "Figures"
weight: 20
---

## timelapse

Step through a set of same-size images by date (daily rain maps, satellite scenes) instead of an animated GIF: drag or click the date track, use the arrow keys (`Home`/`End` jump to the ends), or press play. Small JS handler, no external library. `layouts/shortcodes/timelapse.html` → `layouts/partials/frameslider.html` + `static/js/frameslider.js` (shared with `variable`). The film-strip button downloads the slider as a GIF: every frame with its tag, the chart when there is one, the slider with its labels and the credit (no buttons), at the play interval; photos on another host need a CORS rule there.

Frames go in the shortcode body, one per line: `label | image`. The image is a `data/images.yaml` key or a direct URL/path. The label is shown on the image tag and under the track; dates (`YYYY-MM-DD`, `YYYY-MM`, `YYYY`) read as "10 Oct 2026", "Apr 2024", "2026" (see `dates`), anything else as written.

### Parameters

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

### Autoplay

`autoplay=true tag=false`: consecutive months, playing like a GIF.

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

### Gaps between dates

`spacing="time"` (the default) spaces the ticks by date; `spacing="even"` spaces them equally.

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

### Calendar axis

`axis="month"` with `from` and `to`.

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

### With a chart

`series` adds a record under the photos.

One figure: the photos, a short chart of a record over the same window, the slider, the chart's buttons (Lin \| Log, CSV, PNG), then the caption. The plot area lines up with the slider rail and the calendar axis under the rail dates both, so the marker (filled dot, its value to the left) sits right above the handle and jumps with it; hollow dots mark every frame's date, and a click on the chart jumps the slider to the nearest frame. Frame dates are matched to the record by day, else to the nearest date (`2024-04` → the 1 April value). Takes the chart params of `timeseries` (`ytitle`, `units`, `scale`, `download`, `png`, `name`…) plus `series_height` (default 140px). Below, the SPI-3 frames over a synthetic monthly SPI-3 series; SPI has no units and goes negative, so no units and no log switch.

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

### Long series

`labels="ends"` labels only the first and last of 28 days.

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

Step through a set of same-size images along a variable instead of time (maps by catchment size, return period, scenario). Same figure, controls and parameters as `timelapse`; only the defaults differ. Both shortcodes are thin wrappers over one engine: `layouts/shortcodes/variable.html` → `layouts/partials/frameslider.html` + `static/js/frameslider.js`. The film-strip button downloads the slider as a GIF: every frame with its tag, the chart when there is one, the slider with its labels and the credit (no buttons), at the play interval; photos on another host need a CORS rule there.

### Parameters

Only where it differs from `timelapse`.

| Param     | Default  | Description                                                                                                   |
|-----------|----------|-----------------------------------------------------------------------------------------------------------------|
| `name`    | `Value`  | What the slider varies (e.g. `Catchment area`). Read by screen readers as the slider's name; not shown.        |
| `loop`    | `bounce` | Play loop: `bounce` runs to the last frame and back again; `restart` jumps back to the first. `timelapse` takes the same param with `restart` as default. |
| `gif`     | `low`    | GIF download size, as `timelapse`; the file is `variable.gif`. |
| `spacing` | `even`   | One equal step per frame. `time` is available but only makes sense for date labels.                            |

### Back and forth

Catchments by size, playing one way and then the other.

No label tag (the map title already names the class), opens on the third class, plays faster.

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

### Tall images

Width and caption variants.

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
