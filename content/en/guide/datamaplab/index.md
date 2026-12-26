---
title: "datamaplab"
description: "A map to play with: variables, histogram, colours and classes."
group: "Charts"
weight: 81
---

A [`datamap`](/guide/datamap/) the reader can play with. The menu, or the arrows beside it, changes the variable or the date. The histogram under the map is also the colour bar: hover or tap a shape to see where it falls, or a bar to light up its shapes. The sliders button opens the colours and the classes, and the arrows at the corner open a larger view over the page. For one variable and no controls, use `datamap`. `layouts/shortcodes/datamaplab.html` → `static/js/datamaplab.js`, on top of `static/js/datamap.js`.

Data: one GeoJSON, as in `datamap`, with a column for each variable or date. All of them travel in the same file, so keep it to a few thousand shapes and some ten columns.

## Variables

One line for each, between the two tags. The first is shown on opening.

```text
column | title | units | colour map | group | breaks
```

| Part         | Default             | Description                                                                                       |
|--------------|---------------------|---------------------------------------------------------------------------------------------------|
| `column`     | required            | Column of the GeoJSON.                                                                            |
| `title`      | the column          | Name in the menu and over the histogram.                                                          |
| `units`      | none                | Units, also after the values.                                                                     |
| `colour map` | `cmap`              | Colour map on opening; `_r` reverses it. A second name, after a comma, is for dark mode; without one, dark mode turns the map around, as in `datamap`. |
| `group`      | none                | Heading in the menu. Variables of one group, such as the dates of one variable, share the class limits and the height of the histogram, so they compare. |
| `breaks`     | automatic           | The class limits, both ends included, separated by commas. When a class is too thin to read on the axis, the histogram has one bar per class instead. |

## Parameters

| Param      | Default        | Description                                                                                         |
|------------|----------------|-----------------------------------------------------------------------------------------------------|
| `src`      | required       | The GeoJSON file.                                                                                   |
| `cmap`     | `devon_r`      | Colour map of the lines that give none.                                                             |
| `cmaps`    | `devon,lapaz,buda,batlow,bamako` | The other colour maps in the menu.                                                |
| `ratio`    | `3:2`          | Shape of the map, width:height. The default makes the whole figure about square, to fit a computer screen; on phones the map itself is about square. A given ratio is kept everywhere. |
| `label`, `classes`, `edges`, `zoom`, `base`, `download`, `png`, `name` | as `datamap` | [Parameters of `datamap`](/guide/datamap/#parameters). |
| `title`, `caption`, `credit`, `width`, `align`, … | as `img` | [Common to every figure](/guide/#common-to-every-figure).        |

## Classes

How the values are cut into colours. The reader picks one of these:

| Option | Meaning |
|---|---|
| Equal steps | Every class covers the same range, with round numbers: 1,200, 1,400, 1,600… Classes can hold very different numbers of shapes. The number of classes is approximate, to keep the numbers round. |
| Equal counts | Every class holds about the same number of shapes, so the ranges differ. |
| Set by the author | The limits written in `breaks`. Only there for variables that have them, and then it is the one on opening. |

## Example

The four seasons are one group: same limits, so a darker map is a wetter season. Annual rainfall and population density have their own.

```text
{{</* datamaplab src="datamaplab-rs.json" caption="..." credit="..." */>}}
rain    | Annual rainfall    | mm         | buda_r, buda_r
djf     | December–February  | mm         | buda_r, buda_r | Rainfall by season
mam     | March–May          | mm         | buda_r, buda_r | Rainfall by season
jja     | June–August        | mm         | buda_r, buda_r | Rainfall by season
son     | September–November | mm         | buda_r, buda_r | Rainfall by season
density | Population density | people/km² | lapaz_r        |                    | 0,1,5,20,50,100,300
{{</* /datamaplab */>}}
```

{{< datamaplab src="https://data.possantti.net/blog/guide/datamaplab-rs.json" name="rs-lab" caption="Mean rainfall (1991–2020) and population density (2022) in Rio Grande do Sul, on H3 hexagons of about 250 km²." credit="Data: CHIRPS v3, 1 km population grid; borders: IBGE" >}}
rain    | Annual rainfall    | mm         | buda_r, buda_r
djf     | December–February  | mm         | buda_r, buda_r | Rainfall by season
mam     | March–May          | mm         | buda_r, buda_r | Rainfall by season
jja     | June–August        | mm         | buda_r, buda_r | Rainfall by season
son     | September–November | mm         | buda_r, buda_r | Rainfall by season
density | Population density | people/km² | lapaz_r        |                    | 0,1,5,20,50,100,300
{{< /datamaplab >}}
