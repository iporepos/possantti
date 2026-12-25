---
title: "scatter"
description: "Pairs of values as dots, in groups."
group: "Charts"
weight: 60
---

Pairs of values as dots, in groups compared by colour: catchments of different regions, seasons, gauges. Hover a dot for its readout (its label, or its group, then x and y with units). Click a group, in the legend or on any of its dots, to highlight it: the other groups turn grey; click it again to clear, or Reset (lower left) to go back to the default. An optional 1:1 line for comparing two measures of the same thing. No zoom: the cloud is the message. Very large clouds (simulations, pixels) are better as images. `layouts/shortcodes/scatter.html` → `layouts/partials/chart-assets.html` + `chart-figure.html` (shared with the other charts).

Data: `{"meta": {"xtitle", "xunits", "ytitle", "yunits"}, "groups": {"South": [[x, y, "label"], ...], ...}}`, or a plain `[[x, y], ...]` array for one ungrouped cloud; the label is optional. A comma list of files makes one group per plain array (named by `labels`). Dots shrink and fade as the cloud fills (8 px at 0.85 up to 300 dots, 6 px at 0.6 up to 3000, then 4 px at 0.35), so a dense cloud reads as density. The Lin | Log switch sets both axes; log leaves out dots at or below zero. For one skewed variable, log-transform it in the data and say so in the axis title. The CSV has one row per dot: group, label, x, y.

## Parameters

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
| `title`, `caption`, `credit`, `width`, … | as `img` | [Common to every figure](/guide/#common-to-every-figure). |

## Examples

### Groups

45 catchments in three regions, every group in colour, on log axes (`scale=log`).

```text
{{</* scatter src="scatter-catchments.json" scale=log caption="..." credit="..." */>}}
```

{{< scatter src="scatter-catchments.json" scale=log name="scatter-catchments" caption="Mean flow against catchment area at 45 gauges in three regions: the same power law, a different runoff per square kilometre in each region." credit="Synthetic sample data" >}}

### Highlight

`highlight="South"`: one group against the rest.

```text
{{</* scatter src="scatter-catchments.json" scale=log highlight="South" caption="..." credit="..." */>}}
```

{{< scatter src="scatter-catchments.json" scale=log highlight="South" name="scatter-catchments-south" caption="The southern catchments against the others. Click another region to compare it." credit="Synthetic sample data" >}}

### Reference line

`ref="1:1"`: 3653 daily pairs from two gauges, by season.

```text
{{</* scatter src="scatter-levels.json" ref="1:1" highlight="Winter (JJA)" caption="..." credit="..." */>}}
```

{{< scatter src="scatter-levels.json" ref="1:1" highlight="Winter (JJA)" name="scatter-levels" caption="Ten years of daily water level at two gauges: gauge B reads about 0.1 m above gauge A, a little more in summer; winter in colour." credit="Synthetic sample data" >}}

### Large cloud

A plain array of 15 000 dots: the edge of what a scatter should carry.

```text
{{</* scatter src="scatter-cloud.json" scale=log xtitle="Variable X" ytitle="Variable Y" caption="..." credit="..." */>}}
```

{{< scatter src="scatter-cloud.json" scale=log xtitle="Variable X" ytitle="Variable Y" name="scatter-cloud" caption="15 000 pairs from a long-tailed distribution, no groups, no labels: the dots fade so the cloud reads as density." credit="Synthetic sample data" >}}
