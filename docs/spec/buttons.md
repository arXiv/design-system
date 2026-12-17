---
page: buttons.html
title: "Buttons"
summary: "Each arXiv button family shares the same mechanical spec, with color used to differentiate by context: Open Blue for public pages and Access Lime for internal tools. Public pages are everywhere a reader or author can access. Internal pages include arXiv Check and the Admin Console."
stylesheet: design-system.css
components:
  - id: button-tiers
    title: "Button tiers"
    summary: "arXiv has three button tiers: primary, secondary, and a quiet text-only button (text links can be found on the [typography](typography.md) page)."
    classes:
      - name: ".ds-btn-primary"
        does: "The page's call to action (HTML, PDF on the abstract page). One cluster per view."
      - name: ".ds-btn"
        does: "Adjacent destinations of equal weight but lower priority (TeX Source)."
      - name: ".ds-btn-text"
        does: "Real but minor actions beside a bigger choice: Copy link, Show all authors, Dismiss."
      - name: ".ds-btn .ds-btn-destructive"
        does: "In place of the primary when the action destroys or withdraws something: Withdraw in a confirmation dialog. Never beside a primary."
      - name: "Construction"
        does: "Both filled variants share the V3 build: a 1.5px gradient border (lighter top → darker bottom) from dual `padding-box`/`border-box` backgrounds, plus an inner vignette. Hover brightens; press drops 1px and deepens the vignette."
      - name: "Quiet tier"
        does: "The text button borrows the link’s quietness, not its identity: Link Blue, never underlined, and hover is a background wash — the same feedback the other buttons give. Underlines stay with links, so a reader can still tell “this navigates” from “this acts here.”"
      - name: "No outline tier"
        does: "The secondary is already white fill plus border, and on a white canvas a transparent fill is the same pixels as a white one."
      - name: "Icons"
        does: "Any `.ds-btn` accepts an inline SVG. The stylesheet sizes it in `em`, blocks the baseline gap, and stops it shrinking beside a long label. Set `stroke=\"currentColor\"` and nothing else."
      - name: "Disabled"
        does: "A disabled button keeps its shape, and its label takes the disabled text color, `--ds-text-disabled`, as a disabled field, checkbox or link does. A button with a box also takes a flat gray wash. The text button has no box, so it stays text only, in a paler gray that is at least 3:1 from the active blue, so the state does not rely on color alone ([WCAG 2.2 SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)). The look is the same with `disabled` and with `aria-disabled=\"true\"`. An action that is merely not available yet takes `aria-disabled` instead — see [Forms](forms.md#validation)."
    notes:
      - "When to use a text button vs a text link: Use a text button for actions that do not navigate to a new page. Use a text link when navigating to a new page or to an anchor link on the same page."
  - id: links-styled-as-buttons
    title: "Links styled as buttons"
    summary: "A control that goes to another page is a link, even when it looks like a button. The formats on the abstract page are the common case: each one is an `<a>` with the button classes, so it announces as a link, opens in a new tab, and works with JavaScript off."
    classes:
      - name: ".ds-btn, .ds-btn-primary, .ds-btn-text"
        does: "The same classes as a button. Nothing about the link changes how they look."
      - name: "role=\"link\" aria-disabled=\"true\""
        does: "A disabled link, with no `href`: it has the disabled look of a button with `disabled`, and a screen reader says it is a link that is unavailable. Without the `href` it cannot be followed; without the role a screen reader reads it as plain text."
    notes:
      - "A link cannot take the disabled attribute. To disable one, remove the href and add role=\"link\" and aria-disabled=\"true\". With the href still there the link still works while looking switched off."
  - id: small-actions-attached-to-content
    title: "Small actions attached to content"
    summary: "This component is a variant of text-only buttons and attach a row of tiny controls to a content element. It is used on the HTML papers page for figures, formula, and more. They differ from default text-only buttons via their font size, color, and surrounding container. They appear when hovering over the parent element."
    classes:
      - name: ".ds-element-pill"
        does: "The container: a white pill straddling the bottom edge of the content it belongs to. The wrapper supplies `position: relative`; the pill positions itself inside it."
      - name: ".is-revealed"
        does: "The pill is hidden at rest and shown while the wrapped content is hovered or holds focus. The consumer adds and removes this class; the demo above keeps it on. The pill also shows whenever one of its own actions has keyboard focus. The pill fades in, and under `prefers-reduced-motion` it appears without the fade."
      - name: "role=\"toolbar\", aria-label"
        does: "The pill is one tab stop. Tab reaches its first action, or the one used last, even while the pill is hidden; the arrow keys, Home and End move between its actions. The label names the element: “Equation 2.14”. `element-pill.js`, loaded once on the page, does this. Without it, every action is its own tab stop."
      - name: "The actions"
        does: "Plain `<button>` or `<a>` elements, with no class of their own. The pill gives each its small type, muted color, a wash on hover and a 24px target floor. `.is-cta` marks the one main action in Link Blue."
    rules:
      - "**Input decides how the pill appears, not width.** Test `(hover: hover)` and `(hover: none)`: a narrow window can still have a mouse."
      - "**On a touch-only device, a tap on the content shows the pill** (`.is-revealed`), and a tap elsewhere hides it."
      - "**Short content behind an action opens in a [popover](progressive-disclosure.md#popover)**, never in a browser `alert()`."
  - id: the-close-control
    title: "The close control"
    summary: "Dismissing something is a simple job, but it needs a clear and consistent control everywhere it appears. Wether in an alert, a popover, an announcement banner, or an expanded figure, `.ds-close` supplies the right style."
    classes:
      - name: ".ds-close"
        does: "The whole control. 32×32, quiet tier — no fill, no border, no shadow. It takes `color: inherit`, so one rule serves all four alert palettes, the pale announcement band and dark chrome without knowing which it is on. It sets no position."
      - name: ".is-sr-only"
        does: "Required. The icon is `aria-hidden` under the icon policy, so without this span the control announces as “button” and nothing more."
    notes:
      - "Close vs Dismiss: Use Close for something the reader opened, or when there is not space for a dismiss button. Use Dismiss for something the site put in front of the user."
  - id: icon-only-buttons
    title: "Icon-only buttons"
    group: "Modifiers"
    summary: "A button whose whole label is an icon. `.ds-btn-icon` modifies the shape of a primary, secondary, or text-only button."
    classes:
      - name: ".ds-btn-text.ds-btn-destructive"
        does: "The quiet destructive: the text tier in the danger color, for a remove action in a table row or a toolbar where a filled red on every row would be alarm rather than information. Works with a label as well as with an icon."
      - name: ".ds-btn-icon"
        does: "The shape. Square by `aspect-ratio`, `min-width: 0`, equal padding, no label gap. The icon is drawn larger than an icon beside a label, 16px in place of 14px, and the button stays as tall as a labeled one. Always used *with* a tier — `.ds-btn .ds-btn-text .ds-btn-icon`, never `.ds-btn-icon` alone."
      - name: ".is-sr-only"
        does: "**Required.** The icon is `aria-hidden` under the icon policy, so without this span the control announces as “button” and nothing more. Carbon and Primer both make this name a required prop; the systems that leave it optional are the ones with the known gap here. Prefer it to `aria-label`, which does not survive page translation."
    notes:
      - "Meets accessibility guidelines [WCAG 2.2 SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) Non-text Content (Level A) and [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A)"
  - id: on-dark-surfaces
    title: "On dark surfaces"
    group: "Modifiers"
    summary: "The primary button works everywhere. The gradient border and vignette keep the edge legible on cool, warm, and dark backgrounds. The secondary button can be adapted with a modifier class when using it on a tinted background."
    classes:
      - name: ".on-tint"
        does: "On a *cool* tint, swaps the secondary's white fill for Warm Tint (same luminance, warm hue) so it reads as secondary by material rather than by contrast. On a *warm* tint the default white secondary already sits comfortably."
      - name: ".on-dark"
        does: "For a field dark enough to host white text: an outreach masthead, a photo band. A white fill would read as a paper rectangle stuck to the surface, louder than the primary beside it; `.on-dark` drops the fill so the field shows through and draws the boundary with a white border. See [outreach sites](../outreach.html) for where such fields are allowed. The field itself sets `--ds-focus-ring: var(--ds-focus-ring-on-dark)`, so every control on it, a primary button included, shows a focus ring."
      - name: "Not this"
        does: "A default white secondary on a cool tint pops too hard and reads as primary — that is the case `.on-tint` exists for. Do not put `.on-tint` on a warm tint: its Warm Tint fill melts into the surface. And `.on-dark` is only correct on a dark field; on a light tint use `.on-tint`."
  - id: compact-buttons
    title: "Compact buttons"
    group: "Modifiers"
    summary: "A smaller button for a [compact form](forms.md#compact-form), such as a filter or a single field with its own actions. `.ds-btn-compact` reduces the padding of a primary, secondary, text-only or icon-only button; its color still comes from the surface."
    classes:
      - name: ".ds-btn-compact"
        does: "Sets smaller padding and a smaller minimum width on the button. It works with every tier and with `.ds-btn-icon`. On a touch screen the button keeps its drawn size and its target reaches, unseen, to 44px."
      - name: "When to use it"
        does: "A small form, or a row of controls that sits inside content, where a full-size button would outweigh what it acts on. The main action of a page or of a full form stays full size."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) Target Size (Minimum) (Level AA)"
  - id: button-groups
    title: "Button groups"
    group: "Modifiers"
    summary: "A set of related buttons with a parent container class that spaces them appropriately."
    classes:
      - name: ".ds-btn-group"
        does: "The container. Flex, wrapping, vertically centered, gap `--ds-space-tight`. Nothing about buttons makes their spacing special: two side by side are siblings that belong together, so they take the same gap as any other such pair."
      - name: ".ds-btn-group--stack"
        does: "The same relationship on the other axis. Items align to the start rather than stretching."
      - name: ".ds-btn-group--end"
        does: "Pushes the group to the trailing edge. This is the standard action row at the end of a form, where the primary action comes last. It sits 24px below the form's content. A rule above it is a bare `<hr>`; see [Forms](forms.md). On a phone the buttons stack at full width in the order of the HTML, so the primary action is at the bottom and the order on screen matches the order of the Tab key. To stack them in another order, change the order in the HTML."
      - name: ".ds-btn-group--split"
        does: "One choice at each end, for a pair that goes opposite ways — Back against Continue in a stepped form."
  - id: a-group-of-toggles
    title: "A group of toggles"
    group: "Modifiers"
    summary: "Buttons that each turn on one choice, such as a sort bar: the buttons join into one bar, and the choice that is on is tinted. Each press applies at once. Use a sort bar for up to five ways to sort a list or a set of rows that are not a table. A table sorts from its [column headers](tables.md#sortable-column-headers). A set of data with a [header bar](cards.md#cards-with-a-header-bar), and a search form, sort with a Sort by select in a [compact form](forms.md#compact-form), which stays on one line."
    classes:
      - name: ".ds-btn-group with role=\"group\""
        does: "The bar, named by its label through `aria-labelledby`. When its buttons have `aria-pressed`, they join, and the bar is compact. Here the bar sits in a GET form, so it works without JavaScript; hidden inputs keep the reader's other choices in the address. The group role goes on the bar, not on the form."
      - name: "type=\"submit\" with name and value"
        does: "Each button sends its sort. The button that is on sends the reverse direction, so pressing it again reverses the order."
      - name: "aria-pressed"
        does: "On every button: `\"true\"` on the one that is on, `\"false\"` on the rest. Off is plain; on takes the accent tint."
      - name: ".sort-asc, .sort-desc, .sort-arrow"
        does: "For a sort, the arrow shows the direction on the button that is on, as in a [sortable column header](tables.md#sortable-column-headers). Pressing it again reverses the direction. An `.is-sr-only` span says the direction in words."
      - name: ".ds-btn-group--split"
        does: "Two groups of controls for one list, on one row: the sort bar at the left edge, the other control at the right edge."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A)"
rules:
  - "**A row of actions set among text, such as under each item in a list, has at least one button with a visible edge,** primary or secondary. A text button belongs beside a stronger one, like Cancel beside Submit; on its own among text, it reads as more text."
  - "**Use the right element.** Use a `<button>` for an action that happens on this page, and an `<a>` for anything that goes to another page or another place on this one. Both take the same classes. Do not put a click handler on a link or an `href` on a button."
  - "**Every button needs a text label.** An icon-only button gets its name from a `<span class=\"is-sr-only\">` inside it that says what the button does, such as “Copy link”. Without it, a screen reader says only “button”. Do not use `title` for this, and prefer the span to `aria-label`, because page translation tools skip attributes."
  - "**Show the name unless the icon is universal.** An icon-only button suits the few icons nearly every reader recognizes in the place they expect them: the menu icon at the edge of a header, close in the corner of a dialog, the magnifying glass for search, the trash can beside the one item it deletes, the arrows and the × beside a row in a [list the reader reorders](forms.md#reorderable-list). Everywhere else, show the name beside the icon, and always where there is room for it, such as a row in a menu."
  - "**Say what will happen.** Label a button with the action it performs: “Save changes”, “Download PDF”, “Delete file”. Avoid “OK”, “Yes” and “Submit” on their own, because they only make sense to someone who can see the whole screen."
  - "**Disable, do not hide.** When an action is not available, keep the button in place and add the `disabled` attribute. A button that disappears leaves the user wondering where it went. When the user can do something to make the action available, use `aria-disabled=\"true\"` instead and say what they need to do; see [Forms](forms.md#validation). `aria-disabled` stops nothing on its own: a press still fires, so the page's script has to ignore it, and without JavaScript only `disabled` works. Use `disabled` where it is plain from the page that the control is there; use `aria-disabled` where the reader must still be able to find it with the keyboard, such as in a toolbar."
  - "**When a button acts like a toggle.** If a button switches something on and off and stays pressed, set `aria-pressed=\"true\"` or `\"false\"` on it and update it when it changes. A color change on its own tells a screen reader user nothing. For a setting that is saved, use the [switch](forms.md#switch) instead."
---

# Buttons

Each arXiv button family shares the same mechanical spec, with color used to differentiate by context: Open Blue for public pages and Access Lime for internal tools. Public pages are everywhere a reader or author can access. Internal pages include arXiv Check and the Admin Console.

Load `design-system.css`; internal tools also load `internal-tools.css` and put
`class="ds-internal"` on `<html>`. Every class below is in tier 1 unless it says otherwise.

## Button tiers

arXiv has three button tiers: primary, secondary, and a quiet text-only button (text links can be found on the [typography](typography.md) page).

```html
<!-- Primary / secondary / text -->
<a class="ds-btn ds-btn-primary" href="/html/2604.22725v1">HTML</a>
<a class="ds-btn" href="/src/2604.22725v1">TeX Source</a>
<button class="ds-btn ds-btn-text" type="button">Copy link</button>

<!-- Destructive, in place of the primary -->
<button class="ds-btn ds-btn-destructive" type="button">Withdraw</button>
```

- `.ds-btn-primary` — The page's call to action (HTML, PDF on the abstract page). One cluster per view.
- `.ds-btn` — Adjacent destinations of equal weight but lower priority (TeX Source).
- `.ds-btn-text` — Real but minor actions beside a bigger choice: Copy link, Show all authors, Dismiss.
- `.ds-btn .ds-btn-destructive` — In place of the primary when the action destroys or withdraws something: Withdraw in a confirmation dialog. Never beside a primary.
- `Construction` — Both filled variants share the V3 build: a 1.5px gradient border (lighter top → darker bottom) from dual `padding-box`/`border-box` backgrounds, plus an inner vignette. Hover brightens; press drops 1px and deepens the vignette.
- `Quiet tier` — The text button borrows the link’s quietness, not its identity: Link Blue, never underlined, and hover is a background wash — the same feedback the other buttons give. Underlines stay with links, so a reader can still tell “this navigates” from “this acts here.”
- `No outline tier` — The secondary is already white fill plus border, and on a white canvas a transparent fill is the same pixels as a white one.
- `Icons` — Any `.ds-btn` accepts an inline SVG. The stylesheet sizes it in `em`, blocks the baseline gap, and stops it shrinking beside a long label. Set `stroke="currentColor"` and nothing else.
- `Disabled` — A disabled button keeps its shape, and its label takes the disabled text color, `--ds-text-disabled`, as a disabled field, checkbox or link does. A button with a box also takes a flat gray wash. The text button has no box, so it stays text only, in a paler gray that is at least 3:1 from the active blue, so the state does not rely on color alone ([WCAG 2.2 SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)). The look is the same with `disabled` and with `aria-disabled="true"`. An action that is merely not available yet takes `aria-disabled` instead — see [Forms](forms.md#validation).

> When to use a text button vs a text link: Use a text button for actions that do not navigate to a new page. Use a text link when navigating to a new page or to an anchor link on the same page.

## Links styled as buttons

A control that goes to another page is a link, even when it looks like a button. The formats on the abstract page are the common case: each one is an `<a>` with the button classes, so it announces as a link, opens in a new tab, and works with JavaScript off.

```html
<a class="ds-btn ds-btn-primary" href="/html/2604.22725v1">HTML</a>
<a class="ds-btn" href="/pdf/2604.22725v1">PDF</a>

<!-- disabled: no href, a link's role, and aria-disabled -->
<a class="ds-btn" role="link" aria-disabled="true">Other formats</a>
```

- `.ds-btn, .ds-btn-primary, .ds-btn-text` — The same classes as a button. Nothing about the link changes how they look.
- `role="link" aria-disabled="true"` — A disabled link, with no `href`: it has the disabled look of a button with `disabled`, and a screen reader says it is a link that is unavailable. Without the `href` it cannot be followed; without the role a screen reader reads it as plain text.

> A link cannot take the disabled attribute. To disable one, remove the href and add role="link" and aria-disabled="true". With the href still there the link still works while looking switched off.

## Small actions attached to content

This component is a variant of text-only buttons and attach a row of tiny controls to a content element. It is used on the HTML papers page for figures, formula, and more. They differ from default text-only buttons via their font size, color, and surrounding container. They appear when hovering over the parent element.

```html
<figure class="fig-wrap" style="position: relative;">
  <!-- the figure, formula, or other content -->
  <div class="ds-element-pill" role="toolbar" aria-label="Figure 1" style="bottom: -14px; left: 50%; transform: translateX(-50%);">
    <button type="button"><svg aria-hidden="true">…</svg> Permalink</button>
    <button type="button"><svg aria-hidden="true">…</svg> Alt text</button>
    <button type="button"><svg aria-hidden="true">…</svg> Expand</button>
  </div>
</figure>
<script src="element-pill.js" defer></script>
```

- `.ds-element-pill` — The container: a white pill straddling the bottom edge of the content it belongs to. The wrapper supplies `position: relative`; the pill positions itself inside it.
- `.is-revealed` — The pill is hidden at rest and shown while the wrapped content is hovered or holds focus. The consumer adds and removes this class; the demo above keeps it on. The pill also shows whenever one of its own actions has keyboard focus. The pill fades in, and under `prefers-reduced-motion` it appears without the fade.
- `role="toolbar", aria-label` — The pill is one tab stop. Tab reaches its first action, or the one used last, even while the pill is hidden; the arrow keys, Home and End move between its actions. The label names the element: “Equation 2.14”. `element-pill.js`, loaded once on the page, does this. Without it, every action is its own tab stop.
- `The actions` — Plain `<button>` or `<a>` elements, with no class of their own. The pill gives each its small type, muted color, a wash on hover and a 24px target floor. `.is-cta` marks the one main action in Link Blue.

**Rule.** **Input decides how the pill appears, not width.** Test `(hover: hover)` and `(hover: none)`: a narrow window can still have a mouse.

**Rule.** **On a touch-only device, a tap on the content shows the pill** (`.is-revealed`), and a tap elsewhere hides it.

**Rule.** **Short content behind an action opens in a [popover](progressive-disclosure.md#popover)**, never in a browser `alert()`.

## The close control

Dismissing something is a simple job, but it needs a clear and consistent control everywhere it appears. Wether in an alert, a popover, an announcement banner, or an expanded figure, `.ds-close` supplies the right style.

```html
<button type="button" class="ds-close">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 6 6 18"/>
    <path d="m6 6 12 12"/>
  </svg>
  <span class="is-sr-only">Dismiss announcement</span>
</button>
```

- `.ds-close` — The whole control. 32×32, quiet tier — no fill, no border, no shadow. It takes `color: inherit`, so one rule serves all four alert palettes, the pale announcement band and dark chrome without knowing which it is on. It sets no position.
- `.is-sr-only` — Required. The icon is `aria-hidden` under the icon policy, so without this span the control announces as “button” and nothing more.

> Close vs Dismiss: Use Close for something the reader opened, or when there is not space for a dismiss button. Use Dismiss for something the site put in front of the user.

## Icon-only buttons  (Modifiers)

A button whose whole label is an icon. `.ds-btn-icon` modifies the shape of a primary, secondary, or text-only button.

- `.ds-btn-text.ds-btn-destructive` — The quiet destructive: the text tier in the danger color, for a remove action in a table row or a toolbar where a filled red on every row would be alarm rather than information. Works with a label as well as with an icon.
- `.ds-btn-icon` — The shape. Square by `aspect-ratio`, `min-width: 0`, equal padding, no label gap. The icon is drawn larger than an icon beside a label, 16px in place of 14px, and the button stays as tall as a labeled one. Always used *with* a tier — `.ds-btn .ds-btn-text .ds-btn-icon`, never `.ds-btn-icon` alone.
- `.is-sr-only` — **Required.** The icon is `aria-hidden` under the icon policy, so without this span the control announces as “button” and nothing more. Carbon and Primer both make this name a required prop; the systems that leave it optional are the ones with the known gap here. Prefer it to `aria-label`, which does not survive page translation.

> Meets accessibility guidelines [WCAG 2.2 SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) Non-text Content (Level A) and [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A)

## On dark surfaces  (Modifiers)

The primary button works everywhere. The gradient border and vignette keep the edge legible on cool, warm, and dark backgrounds. The secondary button can be adapted with a modifier class when using it on a tinted background.

```html
<!-- Secondary on a cool tint, and on a committed color field -->
<a class="ds-btn on-tint" href="/issues">Submit a fix</a>
<a class="ds-btn on-dark" href="/subscribe">Subscribe</a>
```

- `.on-tint` — On a *cool* tint, swaps the secondary's white fill for Warm Tint (same luminance, warm hue) so it reads as secondary by material rather than by contrast. On a *warm* tint the default white secondary already sits comfortably.
- `.on-dark` — For a field dark enough to host white text: an outreach masthead, a photo band. A white fill would read as a paper rectangle stuck to the surface, louder than the primary beside it; `.on-dark` drops the fill so the field shows through and draws the boundary with a white border. See [outreach sites](../outreach.html) for where such fields are allowed. The field itself sets `--ds-focus-ring: var(--ds-focus-ring-on-dark)`, so every control on it, a primary button included, shows a focus ring.
- `Not this` — A default white secondary on a cool tint pops too hard and reads as primary — that is the case `.on-tint` exists for. Do not put `.on-tint` on a warm tint: its Warm Tint fill melts into the surface. And `.on-dark` is only correct on a dark field; on a light tint use `.on-tint`.

## Compact buttons  (Modifiers)

A smaller button for a [compact form](forms.md#compact-form), such as a filter or a single field with its own actions. `.ds-btn-compact` reduces the padding of a primary, secondary, text-only or icon-only button; its color still comes from the surface.

```html
<div class="ds-btn-group ds-btn-group--end">
  <button class="ds-btn ds-btn-text ds-btn-compact" type="button">Cancel</button>
  <button class="ds-btn ds-btn-primary ds-btn-compact" type="submit">Rename</button>
</div>
```

- `.ds-btn-compact` — Sets smaller padding and a smaller minimum width on the button. It works with every tier and with `.ds-btn-icon`. On a touch screen the button keeps its drawn size and its target reaches, unseen, to 44px.
- `When to use it` — A small form, or a row of controls that sits inside content, where a full-size button would outweigh what it acts on. The main action of a page or of a full form stays full size.

> Meets accessibility guideline [WCAG 2.2 SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) Target Size (Minimum) (Level AA)

## Button groups  (Modifiers)

A set of related buttons with a parent container class that spaces them appropriately.

**Side by side**

- `.ds-btn-group` — The container. Flex, wrapping, vertically centered, gap `--ds-space-tight`. Nothing about buttons makes their spacing special: two side by side are siblings that belong together, so they take the same gap as any other such pair.

**Stacked — .ds-btn-group--stack**

- `.ds-btn-group--stack` — The same relationship on the other axis. Items align to the start rather than stretching.

**Right-aligned actions — .ds-btn-group--end**

- `.ds-btn-group--end` — Pushes the group to the trailing edge. This is the standard action row at the end of a form, where the primary action comes last. It sits 24px below the form's content. A rule above it is a bare `<hr>`; see [Forms](forms.md). On a phone the buttons stack at full width in the order of the HTML, so the primary action is at the bottom and the order on screen matches the order of the Tab key. To stack them in another order, change the order in the HTML.

**One choice at each end — .ds-btn-group--split**

- `.ds-btn-group--split` — One choice at each end, for a pair that goes opposite ways — Back against Continue in a stepped form.

## A group of toggles  (Modifiers)

Buttons that each turn on one choice, such as a sort bar: the buttons join into one bar, and the choice that is on is tinted. Each press applies at once. Use a sort bar for up to five ways to sort a list or a set of rows that are not a table. A table sorts from its [column headers](tables.md#sortable-column-headers). A set of data with a [header bar](cards.md#cards-with-a-header-bar), and a search form, sort with a Sort by select in a [compact form](forms.md#compact-form), which stays on one line.

**A sort bar**

```html
<form method="get" action="buttons.html#a-group-of-toggles">
  <div class="ds-btn-group" role="group" aria-labelledby="sort-by">
    <span id="sort-by">Sort charts by</span>
    <input type="hidden" name="group" value="cs">
    <button class="ds-btn sort-asc" type="submit" name="sort" value="category-desc" aria-pressed="true">Category <span class="sort-arrow">↑</span><span class="is-sr-only">, A to Z</span></button>
    <button class="ds-btn" type="submit" name="sort" value="holds" aria-pressed="false">Current holds <span class="sort-arrow">↕</span></button>
    <button class="ds-btn" type="submit" name="sort" value="weekly" aria-pressed="false">Weekly holds trend <span class="sort-arrow">↕</span></button>
    <button class="ds-btn" type="submit" name="sort" value="monthly" aria-pressed="false">Monthly holds trend <span class="sort-arrow">↕</span></button>
  </div>
</form>
```

- `.ds-btn-group with role="group"` — The bar, named by its label through `aria-labelledby`. When its buttons have `aria-pressed`, they join, and the bar is compact. Here the bar sits in a GET form, so it works without JavaScript; hidden inputs keep the reader's other choices in the address. The group role goes on the bar, not on the form.
- `type="submit" with name and value` — Each button sends its sort. The button that is on sends the reverse direction, so pressing it again reverses the order.
- `aria-pressed` — On every button: `"true"` on the one that is on, `"false"` on the rest. Off is plain; on takes the accent tint.
- `.sort-asc, .sort-desc, .sort-arrow` — For a sort, the arrow shows the direction on the button that is on, as in a [sortable column header](tables.md#sortable-column-headers). Pressing it again reverses the direction. An `.is-sr-only` span says the direction in words.

**A sort bar with another control**

```html
<div class="ds-btn-group ds-btn-group--split">
  <form method="get" action="buttons.html#a-group-of-toggles">
    <div class="ds-btn-group" role="group" aria-labelledby="sort-by-2">
      <span id="sort-by-2">Sort by</span>
      <button class="ds-btn sort-desc" type="submit" name="sort" value="holds-asc" aria-pressed="true">Current holds <span class="sort-arrow">↓</span><span class="is-sr-only">, largest first</span></button>
      <button class="ds-btn" type="submit" name="sort" value="category" aria-pressed="false">Category <span class="sort-arrow">↕</span></button>
    </div>
  </form>
  <button class="ds-btn ds-btn-text" type="button">Categories (40)</button>
</div>
```

- `.ds-btn-group--split` — Two groups of controls for one list, on one row: the sort bar at the left edge, the other control at the right edge.

> Meets accessibility guideline [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A)

## Rules

### A row of actions among text

- **A row of actions set among text, such as under each item in a list, has at least one button with a visible edge,** primary or secondary. A text button belongs beside a stronger one, like Cancel beside Submit; on its own among text, it reads as more text.

### Accessibility essentials

- **Use the right element.** Use a `<button>` for an action that happens on this page, and an `<a>` for anything that goes to another page or another place on this one. Both take the same classes. Do not put a click handler on a link or an `href` on a button.
- **Every button needs a text label.** An icon-only button gets its name from a `<span class="is-sr-only">` inside it that says what the button does, such as “Copy link”. Without it, a screen reader says only “button”. Do not use `title` for this, and prefer the span to `aria-label`, because page translation tools skip attributes.
- **Show the name unless the icon is universal.** An icon-only button suits the few icons nearly every reader recognizes in the place they expect them: the menu icon at the edge of a header, close in the corner of a dialog, the magnifying glass for search, the trash can beside the one item it deletes, the arrows and the × beside a row in a [list the reader reorders](forms.md#reorderable-list). Everywhere else, show the name beside the icon, and always where there is room for it, such as a row in a menu.
- **Say what will happen.** Label a button with the action it performs: “Save changes”, “Download PDF”, “Delete file”. Avoid “OK”, “Yes” and “Submit” on their own, because they only make sense to someone who can see the whole screen.
- **Disable, do not hide.** When an action is not available, keep the button in place and add the `disabled` attribute. A button that disappears leaves the user wondering where it went. When the user can do something to make the action available, use `aria-disabled="true"` instead and say what they need to do; see [Forms](forms.md#validation). `aria-disabled` stops nothing on its own: a press still fires, so the page's script has to ignore it, and without JavaScript only `disabled` works. Use `disabled` where it is plain from the page that the control is there; use `aria-disabled` where the reader must still be able to find it with the keyboard, such as in a toolbar.
- **When a button acts like a toggle.** If a button switches something on and off and stays pressed, set `aria-pressed="true"` or `"false"` on it and update it when it changes. A color change on its own tells a screen reader user nothing. For a setting that is saved, use the [switch](forms.md#switch) instead.
