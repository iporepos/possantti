---
title: "scatter3d"
description: "Three variables in a box the reader can turn."
group: "Charts"
weight: 70
---

Three variables as dots in a box the reader can turn, in groups compared by colour: the 3D sibling of `scatter`. Drag to rotate, Shift + drag to move the box. The buttons under the chart go to the opening angle (3D) or square-on to two of the axes (XY, XZ, YZ), and Reset restores the opening angle and highlight. Hover a dot for its readout; click a group, in the legend or on any of its dots, to highlight it. On a phone, a sideways drag rotates and an up-down swipe scrolls the page. No zoom and no log scale for now. `layouts/shortcodes/scatter3d.html` → `layouts/partials/chart-assets.html` + `chart-figure.html`; no 3D library: the dots are projected and painted in the shortcode, inside an ECharts chart (box, legend, readout).

Data: as in `scatter`, with a third value: `{"meta": {"xtitle", "xunits", "ytitle", "yunits", "ztitle", "zunits"}, "groups": {"South": [[x, y, z, "label"], ...], ...}}`, or a plain `[[x, y, z], ...]` array. Tested to 20 000 dots, where it still turns but less smoothly; mind the file size too (5570 labelled dots are 200 KB).

## Parameters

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
| `title`, `caption`, `credit`, `width`, … | as `img` | [Common to every figure](/guide/#common-to-every-figure). |

## Examples

### Opening spin

`spin=true`: 180 catchments in three climates, turning slowly until the reader steps in.

```text
{{</* scatter3d src="scatter3d-catchments.json" spin=true caption="..." credit="..." */>}}
```

{{< scatter3d src="scatter3d-catchments.json" spin=true name="scatter3d-catchments" caption="Rain, potential evapotranspiration and runoff at 180 catchments in three climates. Drag to turn the box: the dots lie on one curved sheet, the water balance." credit="Synthetic sample data" >}}

### Large cloud

5570 dots, one per municipality in Brazil.

```text
{{</* scatter3d src="https://data.possantti.net/blog/guide/scatter3d-municipalities.json" view="-35,20" caption="..." credit="..." */>}}
```

{{< scatter3d src="https://data.possantti.net/blog/guide/scatter3d-municipalities.json" view="-35,20" name="scatter3d-municipalities" caption="As many dots as Brazil has municipalities, in its five regions; the values are invented. Click a region to bring it out of the cloud." credit="Synthetic sample data" >}}

### Very large cloud

A plain array of 20 000 dots: the edge case.

```text
{{</* scatter3d src="https://data.possantti.net/blog/guide/scatter3d-lorenz.json" view="35,15" xtitle="X" ytitle="Y" ztitle="Z" caption="..." credit="..." */>}}
```

{{< scatter3d src="https://data.possantti.net/blog/guide/scatter3d-lorenz.json" view="35,15" xtitle="X" ytitle="Y" ztitle="Z" name="scatter3d-lorenz" caption="20 000 states of the Lorenz system, a simple model of convection: two wings that only separate from some angles." credit="Computed from the Lorenz equations" >}}
