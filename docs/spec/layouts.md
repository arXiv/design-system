---
page: layouts.html
title: "Layouts"
summary: "How to use the page container and other page zones. For guidance on where to put content see the patterns under [Organize complex page content](organize-content.md)."
stylesheet: design-system.css
components:
  - id: the-page-container
    title: "The page container"
    summary: "Every page sits in `.ds-container`. It centers the content in a column at the standard reading width, 850px at most, with a margin of at least 24px on each side. For a band that runs edge to edge, see [Full-width bands](#full-width-bands)."
    rules:
      - "**One width per page.** Everything on a page has the same left and right edge. A dense internal tool may use the [wide page](#wide-page); nothing else changes the width."
  - id: sidebar
    title: "Sidebar"
    summary: "A sidebar sits to the right of the main column and contains supplementary content. If the content is secondary, distinct from the main content, and it is important that it not be pushed far down the page, then a sidebar is appropriate."
    classes:
      - name: ".ds-sidebar"
        does: "On an `<aside>` with an `aria-label` (see Accessibility essentials). Its parent becomes the two-column layout, with the main content taking the spare width, the sidebar 17rem wide, and `--ds-space-section` between them. A border frames it, with 8px inside (`--ds-space-2`), and a line separates its blocks, 16px apart (`--ds-space-4`). Its own text is 13px, in IBM Plex Sans Condensed and the muted color, so it reads a step quieter than the main content. A link or a component inside it keeps its own color. Nothing in it is sticky."
      - name: "<aside>"
        does: "The sidebar comes after the main content in the markup. When the two no longer fit side by side, the sidebar wraps below the content at full width, 24px below it (`--ds-space-6`), and a screen reader meets the article first."
      - name: ".ds-acc"
        does: "An accordion inside the sidebar is the same ruled accordion as anywhere else, a step smaller to match the sidebar's text, and single-column for the narrow measure. Several in a row go in a `.ds-acc-stack`. No extra class."
      - name: "<h2>, <h3>"
        does: "A sidebar's heading is an `<h2>`: the sidebar sits beside the main content, not inside one of its sections. A section inside the sidebar is an `<h3>`. Both look like a [panel label](typography.md#panel-label), with no class, when the heading is a child of the sidebar or of a section of it: a heading at the page's size would wrap in a column this narrow. A component placed in a sidebar, such as a card, keeps its own headings. A heading deeper inside a component that is to look like a panel label takes `.ds-panel-label`, as the Cite label of a [paper](papers.md) does. A sidebar that belongs to one section of the page starts one level below that section's heading."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) Info and Relationships (Level A)"
    rules:
      - "**Use a sidebar next to content that will have a similar height as the sidebar.**"
      - "**When the main content needs the width or is much longer or shorter, use a different content organization pattern.** See [Where secondary content goes](organize-content.md#where-secondary-content-goes)."
      - "**The sidebar sits next to and starts level with a text block.** To aid readability, put page headings and other one-line content above the sidebar so they have the width they need to wrap."
      - "**Actions on the main content stay in the main column, not in the sidebar.** A [control needs proximity to what it changes](organize-content.md#where-controls-go), and the sidebar is a column away on a wide screen and wraps below the main content on a narrow one. A form's [action row](forms.md#fields) is one example. A control in the sidebar acts on the sidebar's own content, as Download PDF does in the Files block of a [paper's page](papers.md#the-sidebar)."
  - id: marginalia
    title: "Marginalia and gutter space"
    summary: "At wide screen widths, our max content width leaves enough gutter space on the sides for marginalia. A short note beside the block it belongs to is appropriate for annotation-style content. At narrower widths, it is hidden in an info icon in the block’s top-right corner. Try it by widening and narrowing your screen."
    classes:
      - name: ".ds-marginalia"
        does: "The note, a `<details>`: the first child of a `.ds-card`, so it is read before the thing it annotates."
      - name: ".ds-marginalia-body"
        does: "The text, with `.ds-annotation` for the voice. In the margin it has no chrome; folded, it opens as a small panel under the mark."
      - name: ".is-sr-only"
        does: "Required on the mark. The icon is `aria-hidden`, so without it the control announces as nothing."
    notes:
      - "A margin note is one or two sentences. Anything longer belongs in the main content."
    rules:
      - "**No JavaScript required.** Even the info links use a native disclosure."
      - "**The marginalia appear at 1314px width.** The page width plus a note and its gaps on each side. Below that width, marginal notes are hidden behind an info icon."
      - "**A note should never contain required information.** A reader on a narrow screen may never open or see it, so annotations must contain only optional content."
  - id: scrolling-box
    title: "Scrolling box"
    summary: "Long text that scrolls inside its own container. A tinted ground, a border and smaller text set it apart from the page’s own text. A [monospace font variant](#monospace-scrolling-box) is available."
    classes:
      - name: ".ds-scroll-box"
        does: "The box. It grows with its text up to 20rem, then scrolls. Use it only when what follows has to stay near the text; otherwise let the text run on the page. A soft shadow at the top or bottom edge shows while text is hidden past that edge. The shadow is one signal among several: forced colors mode does not draw it, and there the text cut off at the edge and the link to the full text say that there is more."
      - name: "role=\"region\", aria-labelledby, tabindex=\"0\""
        does: "Required. The tab stop lets a keyboard user scroll the box, and the name says what it holds. Point `aria-labelledby` at the title in the header bar; with no title, use `aria-label`."
      - name: ".ds-card-bar"
        does: "A [header bar](cards.md#cards-with-a-header-bar) names the box and stays in view while the text scrolls. The card is then the frame, and the box has no border of its own. A box with no bar keeps its own border."
      - name: "<a target=\"_blank\">"
        does: "The link to the full text, at the end of the bar. It opens the same text on a page of its own, because a box inside a page is hard for some readers to scroll. It opens in a new tab, so the reader keeps their place in the form, and follows the rule for [links that open a new tab](links.md#rules). Leave it out only when the text exists nowhere else."
  - id: full-width-bands
    title: "Full-width bands"
    group: "Modifiers"
    summary: "`.ds-full` lets a direct child of the container run edge to edge, while its own content lines up with the reading column. It adds no background color of its own."
  - id: secondary-zones
    title: "Secondary zones"
    group: "Modifiers"
    summary: "The default page background is white, and that is the color that primary page content sits on. The **secondary** zone is a tinted band for what introduces or supports that content: the opening of the page, and any closing material."
    classes:
      - name: ".ds-page-header"
        does: "The page title, an `<h1>`, and its introduction, a plain paragraph with no class of its own. These docs pages mark theirs `.ds-section-desc`, which only flags a summary for the docs' digests; a product page leaves it out."
      - name: ".ds-zone-secondary"
        does: "Goes on a `.ds-full` band and gives it the tinted ground and 32px of padding above and below, the same on every band. A band that opens or closes the page runs to the container’s edge. The color is the token `--ds-zone-secondary-bg`: the class is what you write, and the token is the color the class applies, which changes in dark mode."
      - name: ".ds-full"
        does: "On a direct child of `.ds-container`. The child runs across all three columns, from edge to edge, and its padding brings its own content back in line with the center column. It has no background of its own."
    rules:
      - "**The opening band holds the page title, then an introduction or, on a data view, the filter for the whole page; never the title alone.** A title on its own in a tinted band looks unfinished and takes height the reader does not need. An introduction is one to five sentences. A page with neither has no opening band, unless its [set](organize-content.md#rules) uses one; then it needs an introduction."
      - "**A TOC bar hangs from the opening band's bottom edge.** So a page with a [TOC bar](navigation.md#toc-bar) has an opening band, and an introduction in it. A paper is the exception: its TOC bar holds the paper's tools and sits under the site header ([The TOC bar on a paper](papers.md#paper-toc-bar))."
      - "**Never a band across the main content.** A band between two parts of the main content interrupts the reading."
      - "**On an admin tool or a data view**, where the reader needs to find and act on content quickly, a tinted band pushes the main content too far down the page. Separate content with spacing and headings instead; the opening band is the only band."
      - "**Only a direct child can run full width.** `.ds-full` works on children of `.ds-container`; nested deeper it does nothing."
      - "**Do not build a full-width band with negative margins and `100vw`.** `.ds-full` measures the container, so it fits exactly; see [DESIGN-POLICIES](../doc.html?src=docs/DESIGN-POLICIES.md), *Never size a full-bleed band in viewport units*."
  - id: wide-page
    title: "Wide page"
    group: "Modifiers"
    summary: "A dense internal tool can use a wider page: 1080px instead of 850px. Use it for tables and filters that do not fit the standard width, not for prose."
  - id: monospace-scrolling-box
    title: "Monospace scrolling box"
    group: "Modifiers"
    summary: "`.ds-scroll-box--mono` sets a [scrolling box](#scrolling-box) in IBM Plex Mono. Use it for machine text, such as a log, and for a fixed document shown for reference, such as an agreement. This one sits under a header bar."
    classes:
      - name: ".ds-scroll-box--mono"
        does: "Sets the text in IBM Plex Mono. For machine text, such as a log, and for a fixed document shown for reference, such as an agreement."
      - name: "<pre data-no-copy>"
        does: "For text whose line breaks matter. Inside the box a `<pre>` takes the box’s ground and wraps its long lines, so nothing scrolls sideways. `data-no-copy` leaves out the copy button a code block gets."
rules:
  - "**One main landmark.** Put the page's content in a single `<main>`. A page with two, or with none, gives a screen-reader user nothing to jump to."
  - "**Label every aside.** A sidebar is an `<aside>` with an `aria-label` that says what it holds, so it announces as a complementary landmark with a name, not as part of the article. When it has a heading, point `aria-labelledby` at the heading instead, so the two always say the same thing."
  - "**A scrolling box can be reached by keyboard, has a name, and links to its full text.** It has `tabindex=\"0\"`, `role=\"region\"` and a name. Without the tab stop, a keyboard user cannot scroll a box that holds no links or buttons in every browser. The link in its header bar opens the same text on a page of its own, as a fallback for a reader who cannot scroll the box or finds it hard to read there."
---

# Layouts

How to use the page container and other page zones. For guidance on where to put content see the patterns under [Organize complex page content](organize-content.md).

Load `design-system.css`; internal tools also load `internal-tools.css` and put
`class="ds-internal"` on `<html>`. Every class below is in tier 1 unless it says otherwise.

## The page container

Every page sits in `.ds-container`. It centers the content in a column at the standard reading width, 850px at most, with a margin of at least 24px on each side. For a band that runs edge to edge, see [Full-width bands](#full-width-bands).

```html
<main class="ds-container">…</main>
```

**Rule.** **One width per page.** Everything on a page has the same left and right edge. A dense internal tool may use the [wide page](#wide-page); nothing else changes the width.

## Sidebar

A sidebar sits to the right of the main column and contains supplementary content. If the content is secondary, distinct from the main content, and it is important that it not be pushed far down the page, then a sidebar is appropriate.

```html
<div>
<article>…</article>
<aside class="ds-sidebar" aria-label="Supporting information">
  <div>
    <h3>About this sidebar</h3>
    <p>…</p>
  </div>
  <div class="ds-acc-stack">
    <details class="ds-acc" open>
      <summary>Details</summary>
      <div class="ds-acc-body">
        <dl>
          <dt>Last updated</dt><dd>24 Apr 2026</dd>
          <dt>Questions</dt><dd><a href="#">Contact support</a></dd>
        </dl>
      </div>
    </details>
    <details class="ds-acc">
      <summary>More information</summary>
      <div class="ds-acc-body">…</div>
    </details>
  </div>
</aside>
</div>
```

- `.ds-sidebar` — On an `<aside>` with an `aria-label` (see Accessibility essentials). Its parent becomes the two-column layout, with the main content taking the spare width, the sidebar 17rem wide, and `--ds-space-section` between them. A border frames it, with 8px inside (`--ds-space-2`), and a line separates its blocks, 16px apart (`--ds-space-4`). Its own text is 13px, in IBM Plex Sans Condensed and the muted color, so it reads a step quieter than the main content. A link or a component inside it keeps its own color. Nothing in it is sticky.
- `<aside>` — The sidebar comes after the main content in the markup. When the two no longer fit side by side, the sidebar wraps below the content at full width, 24px below it (`--ds-space-6`), and a screen reader meets the article first.
- `.ds-acc` — An accordion inside the sidebar is the same ruled accordion as anywhere else, a step smaller to match the sidebar's text, and single-column for the narrow measure. Several in a row go in a `.ds-acc-stack`. No extra class.
- `<h2>, <h3>` — A sidebar's heading is an `<h2>`: the sidebar sits beside the main content, not inside one of its sections. A section inside the sidebar is an `<h3>`. Both look like a [panel label](typography.md#panel-label), with no class, when the heading is a child of the sidebar or of a section of it: a heading at the page's size would wrap in a column this narrow. A component placed in a sidebar, such as a card, keeps its own headings. A heading deeper inside a component that is to look like a panel label takes `.ds-panel-label`, as the Cite label of a [paper](papers.md) does. A sidebar that belongs to one section of the page starts one level below that section's heading.

> Meets accessibility guideline [WCAG 2.2 SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) Info and Relationships (Level A)

**Rule.** **Use a sidebar next to content that will have a similar height as the sidebar.**

**Rule.** **When the main content needs the width or is much longer or shorter, use a different content organization pattern.** See [Where secondary content goes](organize-content.md#where-secondary-content-goes).

**Rule.** **The sidebar sits next to and starts level with a text block.** To aid readability, put page headings and other one-line content above the sidebar so they have the width they need to wrap.

**Rule.** **Actions on the main content stay in the main column, not in the sidebar.** A [control needs proximity to what it changes](organize-content.md#where-controls-go), and the sidebar is a column away on a wide screen and wraps below the main content on a narrow one. A form's [action row](forms.md#fields) is one example. A control in the sidebar acts on the sidebar's own content, as Download PDF does in the Files block of a [paper's page](papers.md#the-sidebar).

## Marginalia and gutter space

At wide screen widths, our max content width leaves enough gutter space on the sides for marginalia. A short note beside the block it belongs to is appropriate for annotation-style content. At narrower widths, it is hidden in an info icon in the block’s top-right corner. Try it by widening and narrowing your screen.

```html
<div class="ds-card">
<details class="ds-marginalia">
  <summary><svg aria-hidden="true">…</svg><span class="is-sr-only">Note</span></summary>
  <p class="ds-marginalia-body ds-annotation">The note.</p>
</details>
…
</div>
```

- `.ds-marginalia` — The note, a `<details>`: the first child of a `.ds-card`, so it is read before the thing it annotates.
- `.ds-marginalia-body` — The text, with `.ds-annotation` for the voice. In the margin it has no chrome; folded, it opens as a small panel under the mark.
- `.is-sr-only` — Required on the mark. The icon is `aria-hidden`, so without it the control announces as nothing.

> A margin note is one or two sentences. Anything longer belongs in the main content.

**Rule.** **No JavaScript required.** Even the info links use a native disclosure.

**Rule.** **The marginalia appear at 1314px width.** The page width plus a note and its gaps on each side. Below that width, marginal notes are hidden behind an info icon.

**Rule.** **A note should never contain required information.** A reader on a narrow screen may never open or see it, so annotations must contain only optional content.

## Scrolling box

Long text that scrolls inside its own container. A tinted ground, a border and smaller text set it apart from the page’s own text. A [monospace font variant](#monospace-scrolling-box) is available.

```html
<div class="ds-card">
  <div class="ds-card-bar">
    <p id="terms-title"><strong>Terms for the example service</strong></p>
    <a href="…" target="_blank" rel="noopener">Open the full text <svg aria-hidden="true">…</svg><span class="is-sr-only"> (opens in a new tab)</span></a>
  </div>
  <div class="ds-scroll-box" role="region" aria-labelledby="terms-title" tabindex="0">
    <p>…</p>
  </div>
</div>
```

- `.ds-scroll-box` — The box. It grows with its text up to 20rem, then scrolls. Use it only when what follows has to stay near the text; otherwise let the text run on the page. A soft shadow at the top or bottom edge shows while text is hidden past that edge. The shadow is one signal among several: forced colors mode does not draw it, and there the text cut off at the edge and the link to the full text say that there is more.
- `role="region", aria-labelledby, tabindex="0"` — Required. The tab stop lets a keyboard user scroll the box, and the name says what it holds. Point `aria-labelledby` at the title in the header bar; with no title, use `aria-label`.
- `.ds-card-bar` — A [header bar](cards.md#cards-with-a-header-bar) names the box and stays in view while the text scrolls. The card is then the frame, and the box has no border of its own. A box with no bar keeps its own border.
- `<a target="_blank">` — The link to the full text, at the end of the bar. It opens the same text on a page of its own, because a box inside a page is hard for some readers to scroll. It opens in a new tab, so the reader keeps their place in the form, and follows the rule for [links that open a new tab](links.md#rules). Leave it out only when the text exists nowhere else.

## Full-width bands  (Modifiers)

`.ds-full` lets a direct child of the container run edge to edge, while its own content lines up with the reading column. It adds no background color of its own.

```html
<main class="ds-container">
  <div class="ds-full">…</div>
</main>
```

## Secondary zones  (Modifiers)

The default page background is white, and that is the color that primary page content sits on. The **secondary** zone is a tinted band for what introduces or supports that content: the opening of the page, and any closing material.

```html
<main class="ds-container">
  <div class="ds-full ds-zone-secondary">               <!-- tinted: introduces -->
    <header class="ds-page-header">
      <h1>Page title</h1>
      <p>One to five sentences that say what the page is for.</p>
    </header>
  </div>
  <section>…</section>                                  <!-- page ground: the thing itself -->
  <div class="ds-full ds-zone-secondary">               <!-- tinted: supports -->
    <section>…</section>
  </div>
</main>
```

- `.ds-page-header` — The page title, an `<h1>`, and its introduction, a plain paragraph with no class of its own. These docs pages mark theirs `.ds-section-desc`, which only flags a summary for the docs' digests; a product page leaves it out.
- `.ds-zone-secondary` — Goes on a `.ds-full` band and gives it the tinted ground and 32px of padding above and below, the same on every band. A band that opens or closes the page runs to the container’s edge. The color is the token `--ds-zone-secondary-bg`: the class is what you write, and the token is the color the class applies, which changes in dark mode.
- `.ds-full` — On a direct child of `.ds-container`. The child runs across all three columns, from edge to edge, and its padding brings its own content back in line with the center column. It has no background of its own.

**Rule.** **The opening band holds the page title, then an introduction or, on a data view, the filter for the whole page; never the title alone.** A title on its own in a tinted band looks unfinished and takes height the reader does not need. An introduction is one to five sentences. A page with neither has no opening band, unless its [set](organize-content.md#rules) uses one; then it needs an introduction.

**Rule.** **A TOC bar hangs from the opening band's bottom edge.** So a page with a [TOC bar](navigation.md#toc-bar) has an opening band, and an introduction in it. A paper is the exception: its TOC bar holds the paper's tools and sits under the site header ([The TOC bar on a paper](papers.md#paper-toc-bar)).

**Rule.** **Never a band across the main content.** A band between two parts of the main content interrupts the reading.

**Rule.** **On an admin tool or a data view**, where the reader needs to find and act on content quickly, a tinted band pushes the main content too far down the page. Separate content with spacing and headings instead; the opening band is the only band.

**Rule.** **Only a direct child can run full width.** `.ds-full` works on children of `.ds-container`; nested deeper it does nothing.

**Rule.** **Do not build a full-width band with negative margins and `100vw`.** `.ds-full` measures the container, so it fits exactly; see [DESIGN-POLICIES](../doc.html?src=docs/DESIGN-POLICIES.md), *Never size a full-bleed band in viewport units*.

## Wide page  (Modifiers)

A dense internal tool can use a wider page: 1080px instead of 850px. Use it for tables and filters that do not fit the standard width, not for prose.

```html
<main class="ds-container ds-container--wide">…</main>
```

## Monospace scrolling box  (Modifiers)

`.ds-scroll-box--mono` sets a [scrolling box](#scrolling-box) in IBM Plex Mono. Use it for machine text, such as a log, and for a fixed document shown for reference, such as an agreement. This one sits under a header bar.

```html
<div class="ds-card">
  <div class="ds-card-bar">
    <p id="log-title"><strong>Compiler log</strong></p>
    <a href="…" target="_blank" rel="noopener">View raw log <svg aria-hidden="true">…</svg><span class="is-sr-only"> (opens in a new tab)</span></a>
  </div>
  <div class="ds-scroll-box ds-scroll-box--mono" role="region" aria-labelledby="log-title" tabindex="0">
    <pre data-no-copy>…</pre>
  </div>
</div>
```

- `.ds-scroll-box--mono` — Sets the text in IBM Plex Mono. For machine text, such as a log, and for a fixed document shown for reference, such as an agreement.
- `<pre data-no-copy>` — For text whose line breaks matter. Inside the box a `<pre>` takes the box’s ground and wraps its long lines, so nothing scrolls sideways. `data-no-copy` leaves out the copy button a code block gets.

## Rules

### Accessibility essentials

- **One main landmark.** Put the page's content in a single `<main>`. A page with two, or with none, gives a screen-reader user nothing to jump to.
- **Label every aside.** A sidebar is an `<aside>` with an `aria-label` that says what it holds, so it announces as a complementary landmark with a name, not as part of the article. When it has a heading, point `aria-labelledby` at the heading instead, so the two always say the same thing.
- **A scrolling box can be reached by keyboard, has a name, and links to its full text.** It has `tabindex="0"`, `role="region"` and a name. Without the tab stop, a keyboard user cannot scroll a box that holds no links or buttons in every browser. The link in its header bar opens the same text on a page of its own, as a fallback for a reader who cannot scroll the box or finds it hard to read there.
