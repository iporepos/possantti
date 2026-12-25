---
title: "timeseries"
description: "One record over time, or several stacked on one time axis."
group: "Charts"
weight: 30
---

Interactive chart of one record (streamflow, stage, rainfall), or a stack of panels on one shared time axis (rainfall over streamflow, any records compared in parallel), drawn with [ECharts](https://echarts.apache.org/) 5.6 from JSON files: hover readout with units, optional zoom with presets. `layouts/shortcodes/timeseries.html` (and `stack` + `panel`, below) → `layouts/partials/chart-assets.html` (shared with `ensemble`; loaded in the head by `layouts/partials/custom-head.html`, only on pages that use a chart) + `layouts/partials/chart-figure.html` (figure and caption, as `img`).

Data is a JSON array of `[date, value]` pairs, as a page-bundle file next to the page's `index.md` or a URL. A control row sits under every chart: context controls on the left (zoom presets), the Lin | Log switch and the CSV and PNG downloads in the lower-right corner. The CSV holds only the visible zoom window. The sample data on this page is synthetic.

Colours come from the `--chart-*` variables in `static/css/custom.css` (data in the brand accent, warm panel like the code blocks) and follow the dark/light toggle; chart text is Source Sans 3. Control labels and month names follow the page language (i18n `chart.*`).

## Parameters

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

## Stacked panels

`layouts/shortcodes/stack.html` + `layouts/shortcodes/panel.html`, same chart code as `timeseries` (`layouts/partials/timeseries-chart.html`). Put one `panel` per record between `{{</* stack */>}}` and `{{</* /stack */>}}`, top to bottom; `stack` takes the chart params of `timeseries` (`zoom`, `presets`, `scale`, `download`, `png`, `name`, caption…). Panels share the time axis, the zoom and the hover box, and each gets its own date labels. Heights are fixed in px: the chart is their sum, plus 20px at the top, 30px between panels and the bottom labels (or the zoom slider). When that is taller than 85% of the screen, every panel shrinks in proportion, never below 60px. Titles sit inside each panel, top left, so they read at any height. Three or four panels read well; beyond that, use separate charts. The CSV gets one column per panel, named after its title.

| Param         | Default   | Description                                                                                         |
|---------------|-----------|-------------------------------------------------------------------------------------------------------|
| `src`         | required  | Page-bundle file or URL. `[[date, value], ...]`; a comma list (+ `labels`) for several lines in the panel. |
| `type`        | `line`    | `line` \| `bar`.                                                                                       |
| `height`      | 200 / 70  | Panel height in px (the plot area): 200 for a line, 70 for bars.                                      |
| `ytitle`, `units` | none  | Title "ytitle (units)"; the units also follow the value in the hover box. `units=false` for none.     |
| `scale`       | none      | `linear` \| `log` fixes this panel. None: a line follows the Lin \| Log switch, bars stay linear.     |
| `logmin`, `color`, `fill` | as `timeseries` | Per panel; bars default to `--chart-bar` (lilac).                                      |

## Examples

### Default

Hover readout only.

```text
{{</* timeseries src="/guide/flow.json" ytitle="Streamflow" units="m³/s" name="flow" caption="..." credit="..." */>}}
```

{{< timeseries src="/guide/flow.json" ytitle="Streamflow" units="m³/s" name="flow" caption="Daily streamflow, 2019–2024." credit="Synthetic sample data" >}}

### Zoom

`zoom=true presets="all,1y,90d"`: a slider, wheel or pinch, and preset windows.

```text
{{</* timeseries src="/guide/flow.json" ytitle="Streamflow" units="m³/s" zoom=true presets="all,1y,90d" caption="..." credit="..." */>}}
```

{{< timeseries src="/guide/flow.json" ytitle="Streamflow" units="m³/s" zoom=true presets="all,1y,90d" caption="Daily streamflow; drag the slider or pick a window." credit="Synthetic sample data" >}}

### Several records

A comma list in `src`, named by `labels`, opening on the last year.

```text
{{</* timeseries src="/guide/flow.json, /guide/flow-upstream.json" labels="Outlet, Upstream" ytitle="Streamflow" units="m³/s" zoom=true open="last 1y" presets="all,1y,90d" caption="..." credit="..." */>}}
```

{{< timeseries src="/guide/flow.json, /guide/flow-upstream.json" labels="Outlet, Upstream" ytitle="Streamflow" units="m³/s" zoom=true open="last 1y" presets="all,1y,90d" name="flow-two-gauges" caption="Daily streamflow at two gauges on one river: the upstream floods arrive two days earlier and smaller. Click a legend entry to highlight its line; the reset button, lower left, brings all back." credit="Synthetic sample data" >}}

### Two panels

Rainfall bars over streamflow, with one zoom for both.

```text
{{</* stack zoom=true presets="all,2y,6m,30d" name="flow_rain" caption="..." credit="..." */>}}
  {{</* panel src="rain.json" type=bar height=70 ytitle="Rainfall" units="mm" */>}}
  {{</* panel src="/guide/flow.json" height=260 ytitle="Streamflow" units="m³/s" */>}}
{{</* /stack */>}}
```

{{< stack zoom=true presets="all,2y,6m,30d" name="flow_rain" caption="Daily rainfall and streamflow." credit="Synthetic sample data" >}}
  {{< panel src="rain.json" type=bar height=70 ytitle="Rainfall" units="mm" >}}
  {{< panel src="/guide/flow.json" height=260 ytitle="Streamflow" units="m³/s" >}}
{{< /stack >}}

### Three panels

Rainfall, streamflow on a log axis, and stage.

```text
{{</* stack zoom=true name="rain_flow_stage" caption="..." credit="..." */>}}
  {{</* panel src="rain.json" type=bar height=70 ytitle="Rainfall" units="mm" */>}}
  {{</* panel src="/guide/flow.json" height=180 ytitle="Streamflow" units="m³/s" scale=log */>}}
  {{</* panel src="stage.json" height=120 ytitle="Stage" units="m" */>}}
{{</* /stack */>}}
```

{{< stack zoom=true name="rain_flow_stage" caption="Daily rainfall, streamflow (fixed log axis) and stage; the switch moves the stage panel only." credit="Synthetic sample data" >}}
  {{< panel src="rain.json" type=bar height=70 ytitle="Rainfall" units="mm" >}}
  {{< panel src="/guide/flow.json" height=180 ytitle="Streamflow" units="m³/s" scale=log >}}
  {{< panel src="stage.json" height=120 ytitle="Stage" units="m" >}}
{{< /stack >}}

### Fixed log axis

`scale=log scaleswitch=false`: no Lin \| Log switch.

```text
{{</* timeseries src="/guide/flow.json" ytitle="Streamflow" units="m³/s" scale=log scaleswitch=false caption="..." credit="..." */>}}
```

{{< timeseries src="/guide/flow.json" ytitle="Streamflow" units="m³/s" scale=log scaleswitch=false caption="Daily streamflow on a log axis." credit="Synthetic sample data" >}}
