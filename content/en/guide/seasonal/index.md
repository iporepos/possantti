---
title: "seasonal"
description: "The usual year of a record, with its spread."
group: "Charts"
weight: 50
---

The usual year of a record, as a time series: each record is cut into calendar years on a common year, and every day (or month) gets its mean, or median, as a line, with the spread of the years as shaded bands, the middle half darker and most years lighter. No spaghetti: hover anywhere for that day's numbers. Years can be drawn on top, to compare them with the usual range. `layouts/shortcodes/seasonal.html` → `layouts/partials/chart-assets.html` + `chart-figure.html` (shared with `timeseries` and `ensemble`).

Data is the same as `ensemble` with `fold=year`: plain `[date, value]` arrays, daily or monthly, one record or several (`src="a.json, b.json"` with `labels`). Several records are pooled: every year of every record is one sample. Monthly points sit in the middle of their month. Highlighted years (a comma list) are left out of the line and bands, so they are compared with the other years. The hover box rounds values to the data's size and counts the years at that day. The CSV has one row per day (`MM-DD`) or month (`MM`): years, the line, every band edge, the highlighted years. Linear axis only (the bands are stacked areas), no zoom.

## Parameters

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
| `title`, `caption`, `credit`, `width`, … | as `img` | [Common to every figure](/guide/#common-to-every-figure). |

## Examples

### Years compared

`smooth=7 highlight="2026, 2010"`: 31 years of daily streamflow, with two years against the usual range.

```text
{{</* seasonal src="/guide/flow-long.json" smooth=7 highlight="2026, 2010" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-band" caption="..." credit="..." */>}}
```

{{< seasonal src="/guide/flow-long.json" smooth=7 highlight="2026, 2010" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-band" caption="31 years of streamflow as the usual year: the mean, the middle half of the years (darker) and most years (10–90%, lighter); 2026 and 2010 on top." credit="Synthetic sample data" >}}

### Two records

Pooled into one usual year, with `center=median bands="25-75"`: the median and one band.

```text
{{</* seasonal src="/guide/flow.json, /guide/flow-upstream.json" labels="Outlet, Upstream" smooth=7 center=median bands="25-75" ytitle="7-day mean streamflow" units="m³/s" caption="..." credit="..." */>}}
```

{{< seasonal src="/guide/flow.json, /guide/flow-upstream.json" labels="Outlet, Upstream" smooth=7 center=median bands="25-75" ytitle="7-day mean streamflow" units="m³/s" name="seasonal-two-gauges" caption="Six years at two gauges, pooled: the median and the middle half of the years." credit="Synthetic sample data" >}}

### Bars

`type=bar`: monthly rainfall, the mean as bars and the middle half of the years as whiskers.

```text
{{</* seasonal src="rain-monthly.json" type=bar color="--chart-bar" linecolor="--chart-bar-deep" ytitle="Monthly rainfall" units="mm" caption="..." credit="..." */>}}
```

{{< seasonal src="rain-monthly.json" type=bar color="--chart-bar" linecolor="--chart-bar-deep" ytitle="Monthly rainfall" units="mm" name="seasonal-rain-bars" caption="Six years of monthly rainfall as the usual year: the mean of each month as a bar, the middle half of the years (25–75%) as whiskers." credit="Synthetic sample data" >}}
