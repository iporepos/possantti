---
title: "Equations, video and code"
description: "LaTeX math, YouTube videos and highlighted code."
group: "Text"
weight: 80
---

## Equations

Math is rendered by [KaTeX](https://katex.org/) 0.16.9, kept in
`static/js/vendor/katex-0.16.9/` and set up by
`layouts/partials/helpers/katex.html`. It is switched on by `math = true`
under `[params]` in `hugo.toml` and loads only on pages that contain math, so
nothing needs enabling per page (`math: false` in a page's header opts out). Rendering happens in the browser on load, so the page source keeps the
LaTeX verbatim.

### Delimiters

| Syntax | Mode | Renders as |
|---|---|---|
| `$ ... $` | inline | flows inside the sentence |
| `$$ ... $$` | display | its own centred block |

These two are the only delimiters wired up. `\( ... \)` and
`\[ ... \]` are **not** configured and would print literally.
The KaTeX delimiter list and the Goldmark passthrough delimiters in
`hugo.toml` have to agree, so adding a pair means editing both.

### In the text

```text
The index $HAND_i = z_i - z_d$ gives the height of cell $i$ above its
nearest drainage $d$.
```

The index $HAND_i = z_i - z_d$ gives the height of cell $i$ above its nearest
drainage $d$.

### On its own line

```text
$$
Q = \frac{1}{n} A R_h^{2/3} S^{1/2}
$$
```

$$
Q = \frac{1}{n} A R_h^{2/3} S^{1/2}
$$

### Several lines

The `\\` row separator works, but only because
`[markup.goldmark.extensions.passthrough]` is enabled in `hugo.toml`. Without
it, Goldmark parses the markdown inside the delimiters before KaTeX ever sees
it and turns `\\` into a `<br>`, which makes KaTeX throw a parse
error instead of rendering.

```text
$$
\begin{aligned}
P &= E + Q + \Delta S \\
Q &= Q_s + Q_b
\end{aligned}
$$
```

$$
\begin{aligned}
P &= E + Q + \Delta S \\
Q &= Q_s + Q_b
\end{aligned}
$$

### Gotchas

- **Two bare `$` in one paragraph become math.** KaTeX scans text nodes for
  delimiter pairs, so prose like "costs `$5` and `$10`" would be read as one
  math span if those amounts were not in backticks, swallowing the words
  between them. A backslash does not help: Goldmark strips it and leaves a
  bare `$` behind. Backticks do work — KaTeX skips `code` and `pre` elements,
  which is also why the source blocks on this page render as text rather than
  as equations.
- **Subscripts never needed escaping.** `$x_a + y_b$` is safe even without
  passthrough, because CommonMark does not apply `_` emphasis inside a word.
- **`*` inside math does need passthrough.** Unspaced `$a*b*c$` would
  otherwise come out as `$a<em>b</em>c$`.

## Video

YouTube embed wrapped in the same figure block as `img` — caption, credit,
width, alignment. Use it whenever a video is a figure in the flow of a post;
Hugo's own `youtube` ([below](#plain-player)) gives a bare iframe with none of that.
`layouts/shortcodes/ytvideo.html` → `layouts/partials/ytvideo.html`.

### Parameters

| Param | Default | Description |
|---|---|---|
| `id` | — | Video id, or any URL it can be read from: `watch?v=ID`, `youtu.be/ID`, `/embed/ID`. Required. |
| `title` | the `caption`, else `YouTube video` | `title` on the iframe, which is what screen readers announce. |
| `start` | — | Start offset in seconds. |
| `ratio` | `16/9` | Aspect ratio as `W/H`. `4/3` for older footage, `9/16` for a vertical clip. |
| `loading` | `lazy` | `lazy` \| `eager`. Defaults to lazy, unlike the built-in shortcode, since these sit in long posts. |
| `caption` | `""` | Caption text. Same behaviour as `img`. |
| `credit` | `""` → italic "Undefined" | Same normalization as `img`: any existing `(c)`/`©` is stripped; output is always prefixed with a single `©`. |
| `width` | `100%` | Player width. Bare numbers are percent (`width=80` == `"80%"`); other CSS units pass through. Note `img` defaults to `70%` — pass `width=70` to match it. Desktop only: at ≤768px the figure always spans the full column. |
| `align` | `left` | Same as `img`: `left` \| `center` \| `right`. |
| `width_caption` | mirrors `width` | Same as `img`. Pass `100` for the full text column regardless of player width. |
| `align_caption` | `left` | Same as `img`: `left` (ragged-right) \| `center` \| `right`. |

### Default

```text
{{</* ytvideo id="dC8I9PD8V5A" caption="..." credit="..." */>}}
```

{{< ytvideo id="dC8I9PD8V5A" caption="Keith Beven and Jeffrey McDonnell in conversation." credit="The Global Institute for Water Security" >}}

### Full links

All three of these resolve to the same video, so a link pasted straight from
the browser works:

```text
{{</* ytvideo id="dC8I9PD8V5A" */>}}
{{</* ytvideo id="https://www.youtube.com/watch?v=dC8I9PD8V5A&ab_channel=X" */>}}
{{</* ytvideo id="https://youtu.be/dC8I9PD8V5A" */>}}
```

### Width and position

```text
{{</* ytvideo id="..." width=40 align="center" caption="..." */>}}
```

{{< ytvideo id="dC8I9PD8V5A" width=40 align="center" caption="width=40 align=\"center\" — the caption box mirrors the player width by default." >}}

### Caption width

```text
{{</* ytvideo id="..." width=40 width_caption=100 caption="..." */>}}
```

{{< ytvideo id="dC8I9PD8V5A" width=40 width_caption=100 caption="Same 40% player, but width_caption=100 forces the caption to span the full text column instead of mirroring it." >}}

### Shape and start time

`ratio` sets the shape of the player and `start` the opening second.

```text
{{</* ytvideo id="..." ratio="4/3" start="30" caption="..." */>}}
```

{{< ytvideo id="dC8I9PD8V5A" ratio="4/3" width=60 start="30" caption="ratio=\"4/3\" boxes the player for older footage; start=\"30\" opens 30 seconds in." >}}

### Credit

Same rules as in `img`.

An empty/missing credit falls back to italic "Undefined"; an existing `(c)`
or `©` in the string is stripped before the single `©` prefix is added.

```text
{{</* ytvideo id="..." caption="Credit with a redundant (c)" credit="(c) Jane Doe" */>}}
```

{{< ytvideo id="dC8I9PD8V5A" width=40 caption="Credit with a redundant (c)" credit="(c) Jane Doe" >}}

### Plain player

Hugo's own built-in shortcode — there is no project override. It is
documented here because the parameter names are easy to forget. The video id
is the `v=` value from the watch URL.

It gives a bare responsive iframe and nothing else: no caption, credit or width.

#### Parameters

| Param | Default | Description |
|---|---|---|
| `id` | — | Video id. Required. May be passed positionally as the first argument. |
| `title` | `YouTube video` | `title` attribute on the iframe. Worth setting for accessibility. |
| `start` | `0` | Start offset in seconds. |
| `end` | `0` | Stop offset in seconds; `0` plays to the end. |
| `autoplay` | `0` | `1` autoplays. Browsers block this unless `mute=1`. |
| `mute` | `0` | `1` starts muted. |
| `loop` | `0` | `1` loops. |
| `controls` | `1` | `0` hides the player controls. |
| `loading` | `eager` | Pass `lazy` for videos far down a long page. |
| `class` | — | Class for the wrapper `div`. See the gotcha below. |

#### Default

The id alone, with no parameter name.

```text
{{</* youtube dC8I9PD8V5A */>}}
```

{{< youtube dC8I9PD8V5A >}}

#### Named parameters

```text
{{</* youtube id="dC8I9PD8V5A" start="30" title="Beven on reading papers" loading="lazy" */>}}
```

{{< youtube id="dC8I9PD8V5A" start="30" title="Beven on reading papers" loading="lazy" >}}

#### The class trap

**`class` drops the responsive wrapper.** By default the shortcode wraps the iframe in a `div` carrying an inline
`padding-bottom: 56.25%` style, which is what keeps the video 16:9 and
full-width on mobile. Passing `class` **replaces** that inline style rather
than adding to it, so the video collapses to zero height unless the class
supplies its own aspect ratio. Leave `class` alone unless you are also
writing the CSS for it.

## Code blocks

Fenced blocks are highlighted by Hugo's built-in Chroma. `hugo.toml` sets
`markup.highlight.noClasses = false`, so Chroma emits CSS classes instead of
inline colours, and the palette lives in `assets/code-highlight.css` —
catppuccin-latte for light, catppuccin-frappe for dark. That file's header
comment carries the `hugo gen chromastyles` commands to regenerate it.

### Default

Put the language right after the opening fence. **Omit it and there is no
highlighting at all** — just a plain `<pre>` with no `chroma` class.

````text
```python
def hand(dem, drainage):
    return dem - drainage
```
````

```python
def hand(dem, drainage):
    """Height above nearest drainage."""
    return dem - drainage
```

### Options

Options go in braces after the language, comma-separated.

| Option | Example | Effect |
|---|---|---|
| `linenos` | `linenos=true` | Line numbers in a side table (`table` behaves the same as `true`). |
| `linenos=inline` | `linenos=inline` | Line numbers inline, so they are selected along with the code. |
| `hl_lines` | `hl_lines=[2,"4-6"]` | Highlight lines. Single numbers and `"from-to"` ranges both work. |
| `linenostart` | `linenostart=10` | Number the first line as 10 — useful when quoting an excerpt. |

### Line numbers and highlights

`linenos` with `hl_lines`.

````text
```python {linenos=true, hl_lines=["2-3"]}
def exposure_curve(hand, addresses):
    levels = classify(hand)
    counts = tally(addresses, levels)
    return counts.cumsum()
```
````

```python {linenos=true, hl_lines=["2-3"]}
def exposure_curve(hand, addresses):
    levels = classify(hand)
    counts = tally(addresses, levels)
    return counts.cumsum()
```

### Excerpts

`linenostart` keeps an excerpt's real line numbers.

````text
```python {linenos=true, linenostart=142}
for cell in basin:
    yield cell.elevation - cell.drainage
```
````

```python {linenos=true, linenostart=142}
for cell in basin:
    yield cell.elevation - cell.drainage
```

### Fences inside fences

Each source example above is wrapped in a **four**-backtick fence, because
the block it shows uses three. A three-backtick wrapper would be closed by
the inner fence instead of its own, silently shifting the rest of the page.

### Showing shortcodes

Every block on this page that displays shortcode source uses the comment form
of the delimiters, `{{</*` and `*/>}}`, which Hugo prints instead of
executing. Without it the example would render the shortcode a second time.
