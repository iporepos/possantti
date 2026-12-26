---
title: "mymaps"
description: "A Google My Maps map, embedded as a figure."
group: "Charts"
weight: 90
---

One of my [Google My Maps](https://www.google.com/mymaps) maps, embedded with a caption and credit like any other figure. Layers, colours and pop-ups are edited in My Maps, and the page follows. For a value over a territory, in the site's own look, use [`datamap`](/guide/datamap/). `layouts/shortcodes/mymaps.html`.

The map must be shared in My Maps as "anyone with the link". It comes from Google: it needs a connection, stays light in dark mode, and Google may set its cookies on readers who reach it. It loads only when the reader scrolls near it.

## Parameters

| Param    | Default           | Description                                                                                         |
|----------|-------------------|-----------------------------------------------------------------------------------------------------|
| `id`     | required          | The map's id (the `mid` in its address). The whole address or embed link works too.                 |
| `center` | the saved view    | Where the map opens, `"latitude,longitude"`. Needs `zoom` too.                                      |
| `zoom`   | the saved view    | Opening zoom, from 1 (the world) to 20 (a street). Needs `center` too.                              |
| `ratio`  | `4:3`             | Shape of the map, width:height: `"16:9"`, `"2:1"`. At least 360 px tall, for phones.                |
| `title`, `caption`, `credit`, `width`, `align`, … | as `img` | [Common to every figure](/guide/#common-to-every-figure). |

## Examples

### As saved

```text
{{</* mymaps id="1F2r9aE2ikmUPdplswcceL57m57tfWlQ" caption="..." credit="..." */>}}
```

{{< mymaps id="1F2r9aE2ikmUPdplswcceL57m57tfWlQ" caption="The 2024 floods in Porto Alegre, as mapped on 27 May 2024." credit="Iporã Possantti" >}}

### Wide, with its own opening view

`ratio="2:1" center="-30.03,-51.22" zoom=13`: the same map, opening closer to the city centre.

{{< mymaps id="1F2r9aE2ikmUPdplswcceL57m57tfWlQ" ratio="2:1" center="-30.03,-51.22" zoom=13 caption="The centre of Porto Alegre in the 2024 floods." credit="Iporã Possantti" >}}
