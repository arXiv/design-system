---
page: cards.html
title: "Cards"
summary: "When you need to draw a box around related content, reach for a card. Public pages and internal tools each have their own color variations but the use cases are shared. The markup is the same on both surfaces; the internal colors come from `.ds-internal` on a parent element and nothing else changes."
stylesheet: design-system.css
components:
  - id: basic-cards
    title: "Basic cards"
    summary: "A flexible and unopinionated white surface with a hairline border and 8px radius."
    classes:
      - name: ".ds-card"
        does: "The box: white surface, hairline `--ds-border`, 8px radius, padding from the scale. Its first and last children have no outer margin, because the padding is the space at the edges. It sets `position: relative`, so a margin note or an anchored pill measures from it. Its own paragraphs, the `<p>` elements directly inside it, are already in `--ds-text-muted`; a component inside keeps its own color. Set between paragraphs, the card keeps a paragraph’s space below it. A checkbox or radio option (`.ds-check`) or a field (`.ds-field`) that follows a card sits the same 16px below it."
      - name: ".ds-internal"
        does: "On a parent, usually `<html>` or `<body>`. Re-points the accent to Access Lime for everything inside. Nothing on the card itself changes. The basic card has no accent of its own, so it looks the same on both surfaces; what changes is everything inside it that reaches for the accent, such as the button."
  - id: data-cards
    title: "Data cards"
    summary: "Intended for organizing metadata and other reference information: the facts about one record, each pair stacking a label over a value. Cards read correctly on both the Canvas and the Warm Tint."
    classes:
      - name: ".ds-card.ds-card--data"
        does: "On a `<section>` with an `aria-label`, which makes it a named region. A tinted ground (`--ds-tint-warm`) and a 4px top edge in the accent, so it reads as reference rather than content. No padding of its own: the pairs have it."
      - name: "dl > div"
        does: "One pair per `<div>`, `<dt>` label then `<dd>` value. Pairs sit side by side when the card is wide enough for two and stack in one column when it is not; a hairline separates them in both directions."
      - name: "dt, dd"
        does: "The label is 12px, condensed and uppercased by CSS, like a panel label: type it in sentence case. The value is 14px IBM Plex Mono and wraps anywhere, so a long address or identifier stays inside the card. A value that goes somewhere is an `<a href>` and takes the ordinary link colors."
      - name: ".ds-internal"
        does: "The top edge takes Access Lime. The markup is the public one."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) Info and Relationships (Level A)"
    rules:
      - "**Read-only only.** Never place editable fields inside a data card. The filled surface signals “this is system context, not something you control here.”"
      - "**Editable content uses the basic card.** When a group of *editable* fields needs a boundary, use a plain `.ds-card`, a white panel with a hairline and an 8px radius, and not a data card. Keeping the two visually distinct is deliberate: a filled surface reads as read-only system context; a plain bordered panel reads as “you can edit this.”"
      - "**Sidebar placement.** A data card sets no width of its own; the sidebar it sits in does. The contrast between the tinted card and the Canvas creates the visual hierarchy."
      - "**Links in the card.** A value that navigates to a related record (user profile, submission detail) is a link. Limit links to navigational items and do not use them for inline actions."
      - "**Monospace IDs.** Every value renders in IBM Plex Mono (“monospace signals read-only system data”), so an arXiv ID needs no override."
      - "**Row count.** 2–6 pairs is the intended range. If more fields are needed, consider grouping into two separate cards rather than a very tall single card."
  - id: cards-with-a-header-bar
    title: "Cards with a header bar"
    summary: "A set of data with its own controls, such as a table with a filter, is a card whose first row is a header bar. The bar holds the controls for that set only."
    classes:
      - name: ".ds-card-bar"
        does: "The first child of the card. It holds the controls for the set: filters, as a [compact form](forms.md#compact-form) or a [Filters button](filters.md#multiple-choice-filters) with its tags, a sort, and [group actions](tables.md#bulk-actions). They are compact and sit at its start. A total sits at its end when the reader cannot see the whole set: the set runs over more than one page, or the filters hide part of it. When the controls do not fit on one line, the bar wraps and the total takes a line of its own. Its tint is half a table header's, so the two stay apart. A [pager](pager.md#numbered-pages) for the set is the card's last row, below the list."
      - name: ".ds-card"
        does: "The frame. With a header bar it has no padding of its own: a table inside it runs to its edges with no border of its own, and any other content keeps the card's padding."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) Labels or Instructions (Level A)"
    rules:
      - "**A set with no controls is not in a card.** It sits on the page ground under its heading."
  - id: stat-cards
    title: "Stat cards"
    summary: "One number with its label, on the warm tint. Use a group of them for a summary at the top of a dashboard."
    classes:
      - name: ".ds-card--stat"
        does: "A card that holds one number. Warm tint, the same on both surfaces. In a `.ds-card-grid`, stat cards are narrower than other cards and fill the row."
      - name: ".ds-panel-label"
        does: "What the number counts. It comes first, so a screen reader reads the label before the number."
      - name: ".ds-stat-value"
        does: "The number: 2rem, weight 600, with tabular figures so numbers in a row of cards line up."
      - name: ".ds-stat-context"
        does: "Optional. One short line under the number, such as a change or a unit."
  - id: groups-of-cards
    title: "Groups of cards"
    summary: "Peers in a set share one grid. The count of columns does not follow a breakpoint but adjusts to the content. The grid will drop to one column when a card can no longer hold its minimum width."
    classes:
      - name: ".ds-card-grid"
        does: "Cards side by side. The grid supplies the gap, so a card inside it takes no top margin of its own. Any card goes in it, a data card included, and it is the same on both surfaces."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) Reflow (Level AA)"
  - id: cards-that-link
    title: "Cards that link"
    summary: "A card that is one link, for a page whose job is to send the reader somewhere else: the whole card opens the page its heading names."
    classes:
      - name: ".ds-card--link"
        does: "The heading's link covers the whole card, so the card is one target and one tab stop. Hover and keyboard focus mark the whole card."
      - name: "The heading's <a>"
        does: "The only link in the card. A second link or a button inside it cannot be reached by pointer, because the heading's link lies over it."
      - name: ".ds-tag--warning"
        does: "A card that needs attention says so on the card itself. A tag placed first in the card sits in its top corner, beside the heading, so the rest of the card lines up with its neighbors. See [Tags](tags.md)."
    notes:
      - "Meets accessibility guidelines [WCAG 2.2 SC 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) Focus Visible (Level AA) and [WCAG 2.2 SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) Target Size (Minimum) (Level AA)"
    rules:
      - "**Leave detailed figures for the page the card opens.** The card shows its name and, at most, a count or a mark that something needs attention."
  - id: data-list
    title: "Data list"
    summary: "A few short details as label and value pairs, each label beside its value, without a card: for example under an item in a list. Inside an accordion, a plain `<dl>` already lays out pairs."
    classes:
      - name: ".ds-data-list"
        does: "A `<dl>`, one `<div>` per pair, in smaller type. A label never wraps; a long value does."
rules:
  - "**Name a data card.** It is a `<section>` with an `aria-label` such as “User information”, so a screen reader user can jump straight to it and hears what it holds. A section without a name is not exposed as a landmark at all."
  - "**Keep each label with its value.** A label and its value sit together in one `<div>`, `<dt>` first, so they are read as a pair. The label is real text in the markup and the uppercase comes from CSS, so it stays correct for a screen reader and for copy and paste."
  - "**Values are text.** An identifier, an address or a date in a data card is plain text: it can be selected, copied, found with in-page search and read aloud. Do not put a value in an image or draw it with CSS."
  - "**No editable fields inside a data card.** Its tinted surface says read-only. A form control inside it contradicts what the surface tells a sighted reader and puts a focus stop inside a region that announces as reference. Editable fields take a basic `.ds-card`."
---

# Cards

When you need to draw a box around related content, reach for a card. Public pages and internal tools each have their own color variations but the use cases are shared. The markup is the same on both surfaces; the internal colors come from `.ds-internal` on a parent element and nothing else changes.

Load `design-system.css`; internal tools also load `internal-tools.css` and put
`class="ds-internal"` on `<html>`. Every class below is in tier 1 unless it says otherwise.

## Basic cards

A flexible and unopinionated white surface with a hairline border and 8px radius.

**Public**

```html
<div class="ds-card">
  <h3>submit/9720431</h3>
  <p>Spectral gaps in random regular hypergraphs. Submitted 2026-09-18 to math.CO, awaiting moderation.</p>
</div>
```

- `.ds-card` — The box: white surface, hairline `--ds-border`, 8px radius, padding from the scale. Its first and last children have no outer margin, because the padding is the space at the edges. It sets `position: relative`, so a margin note or an anchored pill measures from it. Its own paragraphs, the `<p>` elements directly inside it, are already in `--ds-text-muted`; a component inside keeps its own color. Set between paragraphs, the card keeps a paragraph’s space below it. A checkbox or radio option (`.ds-check`) or a field (`.ds-field`) that follows a card sits the same 16px below it.

**Internal**

```html
<body class="ds-page ds-internal">
  …
  <div class="ds-card">
    <h3>submit/9720431</h3>
    <p>Spectral gaps in random regular hypergraphs. Submitted 2026-09-18 to math.CO, awaiting moderation.</p>
    <div class="ds-btn-group"><button type="button" class="ds-btn ds-btn-primary">Approve</button><button type="button" class="ds-btn">Hold</button></div>
  </div>
```

- `.ds-internal` — On a parent, usually `<html>` or `<body>`. Re-points the accent to Access Lime for everything inside. Nothing on the card itself changes. The basic card has no accent of its own, so it looks the same on both surfaces; what changes is everything inside it that reaches for the accent, such as the button.

## Data cards

Intended for organizing metadata and other reference information: the facts about one record, each pair stacking a label over a value. Cards read correctly on both the Canvas and the Warm Tint.

**Public**

```html
  <section class="ds-card ds-card--data" aria-label="Paper information">
  <dl>
    <div><dt>arXiv ID</dt><dd><a href="#">2311.94082</a></dd></div>
    <div><dt>Submitted</dt><dd>2023-11-07</dd></div>
    <div><dt>Subjects</dt><dd>cond-mat.soft</dd></div>
    <div><dt>Licence</dt><dd><a href="#">CC BY 4.0</a></dd></div>
  </dl>
</section>
```

- `.ds-card.ds-card--data` — On a `<section>` with an `aria-label`, which makes it a named region. A tinted ground (`--ds-tint-warm`) and a 4px top edge in the accent, so it reads as reference rather than content. No padding of its own: the pairs have it.
- `dl > div` — One pair per `<div>`, `<dt>` label then `<dd>` value. Pairs sit side by side when the card is wide enough for two and stack in one column when it is not; a hairline separates them in both directions.
- `dt, dd` — The label is 12px, condensed and uppercased by CSS, like a panel label: type it in sentence case. The value is 14px IBM Plex Mono and wraps anywhere, so a long address or identifier stays inside the card. A value that goes somewhere is an `<a href>` and takes the ordinary link colors.

**Internal**

```html
<body class="ds-page ds-internal">
  …
  <section class="ds-card ds-card--data" aria-label="User information">
  <dl>
    <div><dt>User</dt><dd><a href="#">Katrin Solberg</a></dd></div>
    <div><dt>Email</dt><dd><a href="#">katrin.solberg@example.org</a></dd></div>
    <div><dt>Remote host</dt><dd>192.0.2.41</dd></div>
    <div><dt>Date</dt><dd>2024-12-31</dd></div>
  </dl>
</section>
```

- `.ds-internal` — The top edge takes Access Lime. The markup is the public one.

> Meets accessibility guideline [WCAG 2.2 SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) Info and Relationships (Level A)

**Rule.** **Read-only only.** Never place editable fields inside a data card. The filled surface signals “this is system context, not something you control here.”

**Rule.** **Editable content uses the basic card.** When a group of *editable* fields needs a boundary, use a plain `.ds-card`, a white panel with a hairline and an 8px radius, and not a data card. Keeping the two visually distinct is deliberate: a filled surface reads as read-only system context; a plain bordered panel reads as “you can edit this.”

**Rule.** **Sidebar placement.** A data card sets no width of its own; the sidebar it sits in does. The contrast between the tinted card and the Canvas creates the visual hierarchy.

**Rule.** **Links in the card.** A value that navigates to a related record (user profile, submission detail) is a link. Limit links to navigational items and do not use them for inline actions.

**Rule.** **Monospace IDs.** Every value renders in IBM Plex Mono (“monospace signals read-only system data”), so an arXiv ID needs no override.

**Rule.** **Row count.** 2–6 pairs is the intended range. If more fields are needed, consider grouping into two separate cards rather than a very tall single card.

## Cards with a header bar

A set of data with its own controls, such as a table with a filter, is a card whose first row is a header bar. The bar holds the controls for that set only.

```html
<div class="ds-card">
  <div class="ds-card-bar">
    <form class="ds-form--compact" method="get" action="…" aria-label="Filter holds">
      <label>Status <select class="ds-input" name="status">…</select></label>
      <button class="ds-btn ds-btn-compact" type="submit">Apply</button>
    </form>
    <p>3 of 120 holds</p>
  </div>
  <div class="ds-table-scroll" role="region" aria-label="Recent holds" tabindex="0">
    <table class="ds-table">…</table>
  </div>
</div>
```

- `.ds-card-bar` — The first child of the card. It holds the controls for the set: filters, as a [compact form](forms.md#compact-form) or a [Filters button](filters.md#multiple-choice-filters) with its tags, a sort, and [group actions](tables.md#bulk-actions). They are compact and sit at its start. A total sits at its end when the reader cannot see the whole set: the set runs over more than one page, or the filters hide part of it. When the controls do not fit on one line, the bar wraps and the total takes a line of its own. Its tint is half a table header's, so the two stay apart. A [pager](pager.md#numbered-pages) for the set is the card's last row, below the list.
- `.ds-card` — The frame. With a header bar it has no padding of its own: a table inside it runs to its edges with no border of its own, and any other content keeps the card's padding.

> Meets accessibility guideline [WCAG 2.2 SC 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) Labels or Instructions (Level A)

**Rule.** **A set with no controls is not in a card.** It sits on the page ground under its heading.

## Stat cards

One number with its label, on the warm tint. Use a group of them for a summary at the top of a dashboard.

```html
<div class="ds-card ds-card--stat">
  <p class="ds-panel-label">Member institutions</p>
  <p class="ds-stat-value">1,284</p>
  <p class="ds-stat-context">12 more than last month</p>
</div>
```

- `.ds-card--stat` — A card that holds one number. Warm tint, the same on both surfaces. In a `.ds-card-grid`, stat cards are narrower than other cards and fill the row.
- `.ds-panel-label` — What the number counts. It comes first, so a screen reader reads the label before the number.
- `.ds-stat-value` — The number: 2rem, weight 600, with tabular figures so numbers in a row of cards line up.
- `.ds-stat-context` — Optional. One short line under the number, such as a change or a unit.

## Groups of cards

Peers in a set share one grid. The count of columns does not follow a breakpoint but adjusts to the content. The grid will drop to one column when a card can no longer hold its minimum width.

```html
<div class="ds-card-grid">
  <div class="ds-card">
    <h3>2311.94082</h3>
    <p>Anomalous diffusion in confined active matter. Published 2023-11-07, cond-mat.soft.</p>
  </div>
  <div class="ds-card">…</div>
  <div class="ds-card">…</div>
</div>
```

- `.ds-card-grid` — Cards side by side. The grid supplies the gap, so a card inside it takes no top margin of its own. Any card goes in it, a data card included, and it is the same on both surfaces.

> Meets accessibility guideline [WCAG 2.2 SC 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) Reflow (Level AA)

## Cards that link

A card that is one link, for a page whose job is to send the reader somewhere else: the whole card opens the page its heading names.

```html
<div class="ds-card-grid">
  <div class="ds-card ds-card--link">
    <h3><a href="#">Computer Science</a></h3>
    <p>40 categories</p>
  </div>
  <div class="ds-card ds-card--link">
    <h3><a href="#">Economics</a></h3>
    <p>3 categories</p>
  </div>
  <div class="ds-card ds-card--link">
    <span class="ds-tag ds-tag--warning">Needs attention</span>
    <h3><a href="#">Quantitative Finance</a></h3>
    <p>9 categories</p>
  </div>
</div>
```

- `.ds-card--link` — The heading's link covers the whole card, so the card is one target and one tab stop. Hover and keyboard focus mark the whole card.
- `The heading's <a>` — The only link in the card. A second link or a button inside it cannot be reached by pointer, because the heading's link lies over it.
- `.ds-tag--warning` — A card that needs attention says so on the card itself. A tag placed first in the card sits in its top corner, beside the heading, so the rest of the card lines up with its neighbors. See [Tags](tags.md).

> Meets accessibility guidelines [WCAG 2.2 SC 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) Focus Visible (Level AA) and [WCAG 2.2 SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) Target Size (Minimum) (Level AA)

**Rule.** **Leave detailed figures for the page the card opens.** The card shows its name and, at most, a count or a mark that something needs attention.

## Data list

A few short details as label and value pairs, each label beside its value, without a card: for example under an item in a list. Inside an accordion, a plain `<dl>` already lays out pairs.

```html
<dl class="ds-data-list">
  <div><dt>Comments</dt><dd>18 pages, 6 figures</dd></div>
  <div><dt>DOI</dt><dd><a href="#">10.1016/j.ascom.2026.101198</a></dd></div>
  <div><dt>arXiv ID</dt><dd><a href="#">2609.36857</a></dd></div>
</dl>
```

- `.ds-data-list` — A `<dl>`, one `<div>` per pair, in smaller type. A label never wraps; a long value does.

## Rules

### Accessibility essentials

- **Name a data card.** It is a `<section>` with an `aria-label` such as “User information”, so a screen reader user can jump straight to it and hears what it holds. A section without a name is not exposed as a landmark at all.
- **Keep each label with its value.** A label and its value sit together in one `<div>`, `<dt>` first, so they are read as a pair. The label is real text in the markup and the uppercase comes from CSS, so it stays correct for a screen reader and for copy and paste.
- **Values are text.** An identifier, an address or a date in a data card is plain text: it can be selected, copied, found with in-page search and read aloud. Do not put a value in an image or draw it with CSS.
- **No editable fields inside a data card.** Its tinted surface says read-only. A form control inside it contradicts what the surface tells a sighted reader and puts a focus stop inside a region that announces as reference. Editable fields take a basic `.ds-card`.
