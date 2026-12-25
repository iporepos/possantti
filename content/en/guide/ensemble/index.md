---
title: "ensemble"
description: "Many records on one chart, one highlighted."
group: "Charts"
weight: 40
---

Many records on one chart, compared: every series in grey, one highlighted in colour. Hover a line to light it up and see its name; click to make it the highlight (Reset brings back the default). No zoom: an ensemble always shows the full picture. `layouts/shortcodes/ensemble.html` → `layouts/partials/chart-assets.html` + `chart-figure.html` (shared with `timeseries`).

Data is either a named-series object, `{ "meta": { "ytitle", "units" }, "series": { "name": [[date, value], ...] } }`, or, with `fold=year`, plain `[date, value]` arrays cut into calendar years: one record, or several (`src="a.json, b.json"` with `labels`), whose lines are then named "year label", e.g. "2024 Catsul". The central line is the point-by-point median or mean of the complete series: either beside a highlighted series (dashed, `center`), or itself the highlight (`highlight="mean"`, every series grey). The CSV download is a wide table, one column per series, plus the central line.

## Parameters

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
| `title`, `caption`, `credit`, `width`, … | as `img` | [Common to every figure](/guide/#common-to-every-figure). |

## Examples

### Named series

50 monthly series, with `highlight="Station 17"`.

```text
{{</* ensemble src="rivers.json" highlight="Station 17" name="rivers" caption="..." credit="..." */>}}
```

{{< ensemble src="rivers.json" highlight="Station 17" name="rivers" caption="Monthly runoff at 50 stations; Station 17 highlighted." credit="Synthetic sample data" >}}

### One curve per year

`fold=year smooth=7 median=true`: a 31-year record as seasonal curves, the current year against the median.

```text
{{</* ensemble src="/guide/flow-long.json" fold=year smooth=7 median=true ytitle="7-day mean streamflow" units="m³/s" name="seasonal" caption="..." credit="..." */>}}
```

{{< ensemble src="/guide/flow-long.json" fold=year smooth=7 median=true ytitle="7-day mean streamflow" units="m³/s" name="seasonal" caption="31 years of streamflow, one curve per year; the latest year, 2026, highlighted against the median." credit="Synthetic sample data" >}}

### Two records

Both folded together with `fold=year`, and the mean in colour with `highlight="mean"`.

```text
{{</* ensemble src="/guide/flow.json, /guide/flow-upstream.json" labels="Outlet, Upstream" fold=year smooth=7 highlight="mean" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-two-gauges" caption="..." credit="..." */>}}
```

{{< ensemble src="/guide/flow.json, /guide/flow-upstream.json" labels="Outlet, Upstream" fold=year smooth=7 highlight="mean" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-two-gauges" caption="Six years at two gauges, one curve per year and gauge (hover to read e.g. “2021 Upstream”); the mean of all complete years in colour." credit="Synthetic sample data" >}}
