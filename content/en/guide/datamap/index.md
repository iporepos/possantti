---
title: "datamap"
description: "A map as an infographic, with zoom and hover."
group: "Charts"
weight: 80
---

A map as an infographic: shapes coloured by a value (hexagons, municipalities, basins) over plain land and water, with borders and city names on top. Hover or tap a shape for its value. Zoom with the scroll wheel, the buttons, a double click or a pinch, and drag to move; more cities appear on the way in. A scale bar and the coordinates of two corners follow along. For one image per date or scenario, use the [sliders](/guide/sliders/). `layouts/shortcodes/datamap.html` → `static/js/datamap.js`.

Data: a GeoJSON of polygons in longitude and latitude (EPSG:4326), with a column for the value and one for the name; a QGIS export works. Simplify detailed borders first. The projection is made in the page: equal-area (Albers), fitted to the extent of the data. The download button gives the reader this same file, every column included.

Colours are [Crameri's scientific colour maps](https://www.fabiocrameri.ch/colourmaps/), by name; `_r` reverses one. Dark mode turns a one-way map around, so high values stand out in both modes; two-sided maps such as `vik` keep their direction. For the same colours in both modes, as below, give the same name to `cmap` and `cmap_dark`.

## Parameters

| Param         | Default        | Description                                                                                         |
|---------------|----------------|-------------------------------------------------------------------------------------------------------|
| `src`         | required       | The GeoJSON file.                                                                                     |
| `value`       | required       | Column to colour by.                                                                                  |
| `label`       | `name`         | Column shown on hover, above the value.                                                               |
| `vtitle`, `units` | none       | Title of the colour bar, and the units, also after the value on hover.                                |
| `cmap`        | `devon_r`      | Colour map: `devon_r`, `lapaz_r`, `buda_r`, `batlow_r`, `vik`… List: `static/js/vendor/crameri.js`.   |
| `cmap_dark`   | `cmap`, turned | Colour map in dark mode.                                                                              |
| `classes`     | `6`            | About how many colour classes, with round limits.                                                     |
| `breaks`      | automatic      | The limits themselves, both ends included: `"0,500,1000,2000"`. Wins over `classes`. The colour bar gets a pointed tip at an end that the data go past. |
| `edges`       | `true`         | A thin line round every shape, fading in as the shapes grow on screen. `false`: none.                 |
| `ratio`       | about square   | Shape of the map, width:height: `"2:1"`, `"16:9"`. At least 260 px tall on phones.                    |
| `height`      | `560`          | Largest map height in px, without `ratio`.                                                            |
| `zoom`        | `12`           | Largest zoom.                                                                                         |
| `base`        | South America  | File with the land, water, borders and cities.                                                        |
| `download`, `png` | `true`     | `false` hides the GeoJSON / the PNG download. The PNG keeps the current view.                         |
| `name`        | `map`          | Download file name.                                                                                   |
| `title`, `caption`, `credit`, `width`, `align`, … | as `img` | [Common to every figure](/guide/#common-to-every-figure). |

## Examples

### Full width

1323 hexagons over Rio Grande do Sul.

```text
{{</* datamap src="https://data.possantti.net/blog/guide/datamap-rs-rain.json" value="rain" vtitle="Mean annual rainfall, 1991–2020" units="mm" cmap="buda_r" cmap_dark="buda_r" caption="..." credit="..." */>}}
```

{{< datamap src="https://data.possantti.net/blog/guide/datamap-rs-rain.json" value="rain" vtitle="Mean annual rainfall, 1991–2020" units="mm" cmap="buda_r" cmap_dark="buda_r" name="rs-rain" caption="Mean annual rainfall in Rio Grande do Sul, on H3 hexagons of about 250 km²." credit="Data: CHIRPS v3; borders: IBGE" >}}

### Wide view

`ratio="2:1"`: a lower map that takes less of the screen. The data stay whole, and the sides show more of the surroundings.

{{< datamap src="https://data.possantti.net/blog/guide/datamap-rs-rain.json" value="rain" vtitle="Mean annual rainfall, 1991–2020" units="mm" cmap="buda_r" cmap_dark="buda_r" ratio="2:1" name="rs-rain-wide" caption="Mean annual rainfall in Rio Grande do Sul, on H3 hexagons of about 250 km²." credit="Data: CHIRPS v3; borders: IBGE, Natural Earth" >}}

4495 hexagons over all of Brazil. Their edges are faint while the hexagons are tiny, and grow clearer as you zoom in. `edges=false` leaves them out.

{{< datamap src="https://data.possantti.net/blog/guide/datamap-br-rain.json" value="rain" vtitle="Mean annual rainfall, 1991–2020" units="mm" cmap="buda_r" cmap_dark="buda_r" ratio="2:1" name="brazil-rain-wide" caption="Mean annual rainfall in Brazil, on H3 hexagons of about 1,770 km²." credit="Data: CHIRPS v3; borders: IBGE, Natural Earth" >}}

### Smaller

`width=60 align="center"`, and `width=80` for Brazil.

{{< datamap src="https://data.possantti.net/blog/guide/datamap-rs-rain.json" value="rain" vtitle="Mean annual rainfall, 1991–2020" units="mm" cmap="buda_r" cmap_dark="buda_r" width=60 align="center" name="rs-rain-small" caption="Mean annual rainfall in Rio Grande do Sul, on H3 hexagons of about 250 km²." credit="Data: CHIRPS v3; borders: IBGE" >}}

{{< datamap src="https://data.possantti.net/blog/guide/datamap-br-rain.json" value="rain" vtitle="Mean annual rainfall, 1991–2020" units="mm" cmap="buda_r" cmap_dark="buda_r" width=80 align="center" name="brazil-rain-small" caption="Mean annual rainfall in Brazil, on H3 hexagons of about 1,770 km²." credit="Data: CHIRPS v3; borders: IBGE" >}}
