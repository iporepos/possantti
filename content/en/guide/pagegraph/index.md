---
title: "pagegraph"
description: "A map of how posts, projects and publications connect."
group: "Charts"
weight: 75
---

A map of the site's posts, projects and publications: every page is a dot, every connection a line. Hover a dot to see its neighbours, drag it and the map follows, click it to open the page. On a phone, the first tap shows the name and the second opens the page. Zoom with the wheel, the buttons in the corner, a double click or two fingers, and drag the background to move around; dots and names keep their size, so zooming in shows more names. The top button opens a larger view over the page (Esc closes it). Click Blog, Projects or Publications in the legend to keep only those in colour, the rest in pale grey; click again for all. Hugo makes the map at every build, in the language of the page; pages with no connection are left out, except the one you are on. `layouts/shortcodes/pagegraph.html` → `static/js/pagegraph.js` (no library), with the connections from `layouts/partials/page-links.html`.

## Two kinds of line

- **Link**, thick: one page links to the other in its text, or names it in its header; for a publication, its DOI in the text counts too. They all look the same, and a link in one language counts in both.
- **Shared tag**, thin and pale: the two pages have a tag in common. Each page keeps only its strongest ones, and a rare tag is stronger than a common one.

Both are grey: the colour is for the pages, one for each area. A link also pulls harder than a shared tag, so linked pages sit closer together.

To connect two pages without a link in the text, name one in the header of the other:

```yaml
related: ["blog/the-wave", "projects/floods-2024"]
```

## In the sidebar

Posts, projects and publications have the same map in their sidebar, with the page being read in the centre. That page and its neighbours are highlighted from the start, as if the cursor were on it, with the name of the page and the rest pale; hover any dot to move the highlight there and see the names of its neighbours. This is the `start` parameter, which a map in the text can use too. The highlight is off while a type of page is picked in the legend, and in the larger view. The map shows the whole site. If it gets crowded one day, `mapSteps` in `hugo.toml` limits it, on every page at once, to so many steps from the page being read.

## Parameters

| Param | Default | Description |
|---|---|---|
| `tags` | `2` | Tag lines each page keeps. A page can show more when others choose it. `0` shows links only. |
| `steps` | `0` | How far the map goes from the page it is on, counted in lines. `0` shows every connected page. On posts, projects and publications only. |
| `names` | `8` | Names always shown, for the most connected pages (more when zoomed in, and at least 12 in the larger view). The others appear on hover. |
| `start` | `false` | `"true"` highlights the page the map is on from the start, with its name and its neighbours, as in the sidebar. On posts, projects and publications only. |
| `height` | `440px` | Height of the map. |
| `title`, `caption`, `credit`, `width`, … | as `img` | [Common to every figure](/guide/#common-to-every-figure). |

## Example

```text
{{</* pagegraph caption="..." credit="..." */>}}
```

{{< pagegraph caption="Posts, projects and publications on this site, and how they connect." credit="Iporã Possantti" >}}
