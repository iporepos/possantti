---
title: "Guide"
description: "How to use this site's figures, charts and text features."
outputs: [html]
cascade:
  build:
    list: local   # out of the site's feed, sitemap and page lists; the guide still lists its own pages
  params:
    sidebar: true
    noindex: true
---

How to use this site's own building blocks: what each one shows, its options, and live examples. Internal notes, in English only.

## I want to show…

| What | Use |
|---|---|
| a photo or a figure | [`img`](/guide/images/#img) |
| several photos in one frame | [`album`](/guide/images/#album) |
| a change between two images | [`before_after`](/guide/images/#before_after) |
| a change over many dates | [`timelapse`](/guide/sliders/#timelapse) |
| maps along a size, a scenario or a return period | [`variable`](/guide/sliders/#variable) |
| a record over time, or several in parallel | [`timeseries`](/guide/timeseries/), with [`stack`](/guide/timeseries/#stacked-panels) |
| one record against many others | [`ensemble`](/guide/ensemble/) |
| what a usual year looks like | [`seasonal`](/guide/seasonal/) |
| how two variables relate | [`scatter`](/guide/scatter/) |
| how three variables relate | [`scatter3d`](/guide/scatter3d/) |
| a value over a territory, with zoom | [`datamap`](/guide/datamap/) |
| several variables or dates over a territory, to explore | [`datamaplab`](/guide/datamaplab/) |
| one of my Google maps, with its layers | [`mymaps`](/guide/mymaps/) |
| how posts, projects and publications connect | [`pagegraph`](/guide/pagegraph/) |
| an equation | [`$ … $`](/guide/writing/#equations) |
| a video | [`ytvideo`](/guide/writing/#video) |
| code | [fenced blocks](/guide/writing/#code-blocks) |

For fonts, text sizes and colours, see [Visual identity](/guide/identity/).

## Common to every figure

These work the same way in every image, slider, chart and video. Each page lists only what differs.

| Param | Default | Description |
|---|---|---|
| `title` | none | Bold hook before the caption, for readers skimming the post. In `ytvideo` it names the player instead. |
| `title_sep` | `.` | Separator between title and caption. |
| `caption` | none | Caption text. |
| `credit` | italic "Undefined" | Always printed with a single `©`; one already in the text is dropped. |
| `width` | `100%`; `70%` in `img` and `album` | Share of the text column: `width=80` is 80%. Phones always use the full column. |
| `align` | `left` | Position of the figure: `left`, `center` or `right`. |
| `width_caption` | as `width` | Width of the caption: `100` for the full column. |
| `align_caption` | `left` | Alignment of the caption text. |

## Sidebar

The bar on the right lists the headings of the page and where to go next. It is set in a page's header, and an area's `_index.md` can set it for every page inside:

```yaml
# content/en/guide/_index.md: on for the whole area
cascade:
  params:
    sidebar: true
```

```yaml
# any single page: its own header wins
sidebar: false
```

With nothing set, a page has no sidebar.

It steps aside while someone reads: it fades away as the page is scrolled down and comes back at the end of the text. The button above the go-to-top arrow brings it in or sends it away at any time. Once brought in, it stays until the reader goes back to the top of the page. On short pages it doesn't move by itself.

On posts, projects and publications, "where to go next" is a list of five related pages. Hugo picks them by the links between pages and the tags they share. To choose some yourself, name them in the header as area and folder: they come first, in your order, and the rest of the list is filled as usual. A pick is a real link, like one in the text: it counts for both pages, in both languages, so write it once. It also draws a thick line on the [map of pages](/guide/pagegraph/).

```yaml
related: ["blog/the-wave", "projects/floods-2024"]
```
