---
page: alerts.html
title: "Alerts"
summary: "Alerts are a critical component of successful user journeys. They go hand in hand with [form validation](forms.md) but have many uses beyond forms as well. Alerts are always related to the content of the page they are on. For general announcements, see [messages](messages.md)."
stylesheet: design-system.css
components:
  - id: the-four-states
    title: "The four alert states"
    summary: "arXiv's design system contains four alerts that align with user expectations and established UI practices. Each state conveys a tone through color: **Success** uses green to signal that all is well, **info** is a calm blue, **warning** is an attention-grabbing yellow, while **error** is a powerful red and is reserved for blocking or failed states, and for a paper that has been withdrawn or removed. Color sets the tone; the icon and the title convey the meaning, so a reader who cannot see the color still knows what kind of message it is."
    classes:
      - name: ".ds-alert"
        does: "The container. On its own it is the info state; add a state class for success, warning or error. An alert that appears after the page has loaded goes into a container that is already in the page, with `role=\"status\"` for success and info and `role=\"alert\"` for warning and error. An alert that is in the page as it loads, such as the warning above, takes no role, and neither does one that focus moves to, such as a [form's error summary](forms.md#alerts-in-forms): focus already makes it heard."
      - name: ".ds-alert--success, --warning, --error"
        does: "The state: `.ds-alert--success`, `.ds-alert--warning`, or `.ds-alert--error`. Sets the background, border, and text color from the status tokens. There is no info class: info is the container's own colors. The same classes and the same colors on both surfaces."
      - name: ".ds-alert-icon"
        does: "The icon, an inline SVG with `aria-hidden=\"true\"`. Each state has its own shape: a check, an “i”, a triangle, an octagon with a “!”; an “x” would read as a close control. Copy the icon element whole, attributes included: Lucide draws each “!” or “i” dot as a 0.01-unit path that only renders with `stroke-linecap=\"round\"`. Without these attributes it renders as an empty hairline outline."
      - name: ".ds-alert-content"
        does: "Holds the text. One or more `<p>` elements; a link inside it takes the alert’s own color."
      - name: ".ds-alert-title"
        does: "The leading line, in bold. It names the situation, and it is what conveys the meaning for a reader who cannot see the icon or the color. Optional on a one-line alert. On a notice that changes how the whole page is read, such as a [withdrawn paper's](papers.md#withdrawn-papers), it is a heading one level below the page heading, and keeps the alert's size and color."
    notes:
      - "Meets accessibility guidelines [WCAG 2.2 SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) Use of Color (Level A), [WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) Contrast (Minimum) (Level AA), and [WCAG 2.2 SC 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) Status Messages (Level AA)"
  - id: single-line
    title: "Single line"
    group: "Modifiers"
    summary: "Some messages are meant to be short and do not need lead-in text. Alerts can also be just a single line."
    classes:
      - name: ".ds-alert-content"
        does: "One `<p>` and no `.ds-alert-title`. The sentence itself has to name the state, because there is no title to do it."
  - id: dismissible
    title: "Dismissible"
    group: "Modifiers"
    summary: "The dismiss control, fully documented on [Buttons](buttons.md#the-close-control), should be used for non-essential messages that the user can ignore without impeding progress. Critical form errors should never be dismissible."
    classes:
      - name: ".ds-close"
        does: "The dismiss control, documented on [Buttons](buttons.md#the-close-control). Put it last inside `.ds-alert`; the alert pushes it to the end of the row and it takes the alert’s color. Removing the alert from the page is the host’s job: the stylesheet gives the control no behavior."
      - name: ".is-sr-only"
        does: "Required inside the control. The icon is `aria-hidden`, so without this span the button announces as “button” and nothing more."
    notes:
      - "Meets accessibility guidelines [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A) and [WCAG 2.2 SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) Target Size (Minimum) (Level AA)"
  - id: work-in-progress
    title: "Work in progress"
    group: "Modifiers"
    summary: "When the reader has to wait for work that takes more than a moment, such as files being processed, an info alert says so, and a spinner takes the icon's place. The words say what is happening and what happens next. The spinner only shows that the work is still going on. When the work ends, the result takes the alert's place: a success or an error."
    classes:
      - name: ".ds-spinner"
        does: "On the inline SVG, the `loader-circle` [icon](icons.md), which is three quarters of a ring. It turns once a second. In an alert it goes on the icon, beside `.ds-alert-icon`, and takes the icon's size. In a line of text it is the height of a letter and takes the text's color. With reduced motion it stands still, and the words still say what is happening."
      - name: "aria-hidden=\"true\""
        does: "On the SVG. A screen reader hears the words, never the spinner, so a spinner never stands alone: it always has words beside it."
      - name: "role=\"status\""
        does: "On a container that is in the page as it loads. The script puts the alert, or the line of text, into it when the work starts, so a screen reader says it without moving focus. When the work succeeds, the script puts the result into it in place of the spinner. A page that reloads to show progress needs no role."
      - name: "role=\"alert\""
        does: "On a second container, straight after the first, in the page as it loads and empty. When the work fails, the script empties the status container and puts the error into this one. An error cannot wait, so a screen reader says it at once, like every error alert. The error shows where the spinner was."
    notes:
      - "Meets accessibility guidelines [WCAG 2.2 SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) Pause, Stop, Hide (Level A) and [WCAG 2.2 SC 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) Status Messages (Level AA). A spinner may keep turning only while real work is in progress. Nothing is in progress on this page, so each example stops after five seconds."
    rules:
      - "**Only for a wait the reader notices.** Work that ends within about a second shows no spinner: an alert that appears and goes at once is a distraction."
      - "**Say what happens next.** “This page updates when processing has finished” tells the reader whether to wait, reload or come back later."
      - "**The spinner goes when the work ends.** The result takes its place: a success alert, or an error alert that says what to do. A spinner that keeps turning after the work has ended, or failed, tells the reader to keep waiting."
      - "**An alert for the page's main work, a line of text for a small action.** Processing files is what the page is for, so it gets the alert. Saving one setting gets a line of text beside the control."
  - id: several-of-one-kind
    title: "Several alerts of one kind"
    group: "Modifiers"
    summary: "When several alerts of one kind would show in the same place, such as two successes after an upload, they share one alert: a title, then a bulleted list with one item for each. A reader then meets one alert of each kind, most severe first: error, warning, success, info. One alert on its own stays as it is, with no list."
    classes:
      - name: ".ds-alert-title"
        does: "One title for the whole list. It names the situation when the items share one, such as “Upload complete”. When they do not, it is the kind and the count: “2 warnings”. Derive the count from the items."
      - name: "<ul>"
        does: "One `<li>` for each alert that was joined, in the order they happened. Bullets, not numbers: the order means nothing. A [form's error summary](forms.md#alerts-in-forms) is the one numbered list, because each of its rows links to a field, in the order of the page."
      - name: "<li>"
        does: "A plain sentence or two that stands on its own, with no title. This is the form to aim for. See [Writing the message](#writing-the-message)."
      - name: "<li><strong>"
        does: "The other form, for an app that gathers its alerts as they are raised and cannot rewrite them: each item keeps its own title as a bold lead, ending in a full stop, then its text. Use one form or the other across an app, not both."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) Info and Relationships (Level A). A screen reader says how many items the list holds."
    rules:
      - "**Never mix kinds in one alert.** A warning inside a red alert, or a success inside a yellow one, takes the meaning away from the color and the icon. Two kinds make two alerts."
      - "**Only alerts that share a place.** An alert that belongs beside the content it refers to stays there, and is not moved into a list at the top of the page."
rules:
  - "The default position is at the top of the main content area, below the page title."
  - "When possible, place alerts close to the content they refer to. This reduces cognitive load on our users."
  - "Alerts live in the main content area, not tucked away in a sidebar."
  - "We cannot expect a user to scroll up or down to catch a timely message. It either needs to appear in the area where they are working, or the page needs to scroll them to the area where the message appears."
  - "**Mark what needs attention where it is.** When some items in a set need attention, put a [status tag](tags.md) on each card or row, not an alert that lists the items, which the reader then has to find."
  - "**Title:** Announce the situation in a few words, for example “No files found”."
  - "**Body:** What the user should do about it, for example “Check the contents of the tarball or zip.”"
  - "**Links help:** When available, offer links inside the body that take the user to the next step."
  - "**Focus on action:** Stay focused on what the user needs to do, do not explain what went wrong internally. “Enter a complete email address” is better than “Validation failed”."
  - "**arXiv’s voice:** Plain, jargon-free, contraction-free, and we never blame the user. “The file failed to render” is better than “You uploaded a bad file”."
  - "**One row when possible:** Shorter is better. Alerts should not crowd out the content they are supporting."
  - "**In a list, each item stands on its own:** When [several alerts share one](#several-of-one-kind), write each item as a plain sentence or two that says what happened and what to do, without a title: “7 files were added to your submission.”"
  - "Both can hold a passage that is not a result, a warning or an error. What the reader has to do with it decides which one."
  - "**Info alert:** One thing worth knowing here, which needs no action. Reading is optional. It is short and has no label. For example: “Looking for the arXiv license? It is part of the Submission Agreement and does not need to be explicitly chosen.”"
  - "**Note:** Guidance or a requirement for the task, to read before acting. It has a label that says what it is, and it can be longer. See [Notes](messages.md#notes)."
  - "**Choose the role by state.** Put `role=\"status\"` on a success or info alert: it is polite, and a screen reader announces it when idle. Put `role=\"alert\"` on a warning or error alert: it is assertive, and a screen reader announces it immediately. Do not use `role=\"alert\"` for anything that can wait."
  - "**Put the role on a container that is already in the page.** A screen reader announces a change inside a region it already knows; a new element that arrives with its role and its text together is often not announced. Write an empty container with the role where the alert will appear, and put the alert into it when the action is done."
  - "**No role on an alert that is in the page as it loads, or that focus moves to.** A role announces a change, and a screen reader does not reliably announce an alert that was there from the start, such as the warning on an older version of a paper. Put that alert where the reader meets it early, straight after the page heading. An alert that focus moves to, such as a [form's error summary](forms.md#alerts-in-forms), needs no role either: focus already makes it heard."
  - "**Announce the result of an action.** Copy, Permalink and the theme control change nothing a reader can see: see [Show that something was copied](action-feedback.md)."
  - "**Say the state in words.** The icon is `aria-hidden=\"true\"` and the color is invisible to a screen reader, so the title or the first words of the message must convey the meaning: “Could not load the PDF”, not “Oops”."
  - "**Copy the icon whole.** Each state has its own icon shape, and the shape is part of the meaning. Copy the `<svg>` element with every attribute it has: the “i” and “!” dots are drawn as tiny paths that only render with `stroke-linecap=\"round\"`, and without it the icon is an empty outline."
  - "**Name the dismiss control.** The `.ds-close` button needs a `<span class=\"is-sr-only\">` that says what it dismisses, such as “Dismiss this message”. Do not use `title` or `aria-label` for this, because page translation tools skip attributes."
  - "**Put focus somewhere after a dismiss.** Removing the alert removes the focused button with it. Move focus to the element just before where the alert was, so a keyboard user is not dropped back to the top of the page."
---

# Alerts

Alerts are a critical component of successful user journeys. They go hand in hand with [form validation](forms.md) but have many uses beyond forms as well. Alerts are always related to the content of the page they are on. For general announcements, see [messages](messages.md).

Load `design-system.css`; internal tools also load `internal-tools.css` and put
`class="ds-internal"` on `<html>`. Every class below is in tier 1 unless it says otherwise.

## The four alert states

arXiv's design system contains four alerts that align with user expectations and established UI practices. Each state conveys a tone through color: **Success** uses green to signal that all is well, **info** is a calm blue, **warning** is an attention-grabbing yellow, while **error** is a powerful red and is reserved for blocking or failed states, and for a paper that has been withdrawn or removed. Color sets the tone; the icon and the title convey the meaning, so a reader who cannot see the color still knows what kind of message it is.

```html
<div class="ds-alert ds-alert--warning">
  <svg class="ds-alert-icon" viewBox="0 0 24 24" stroke-width="2"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <!-- Lucide icon paths -->
  </svg>
  <div class="ds-alert-content">
    <p class="ds-alert-title">You are viewing version 1</p>
    <p>A newer version is available — <a href="…">version 3</a>.</p>
  </div>
</div>
```

- `.ds-alert` — The container. On its own it is the info state; add a state class for success, warning or error. An alert that appears after the page has loaded goes into a container that is already in the page, with `role="status"` for success and info and `role="alert"` for warning and error. An alert that is in the page as it loads, such as the warning above, takes no role, and neither does one that focus moves to, such as a [form's error summary](forms.md#alerts-in-forms): focus already makes it heard.
- `.ds-alert--success, --warning, --error` — The state: `.ds-alert--success`, `.ds-alert--warning`, or `.ds-alert--error`. Sets the background, border, and text color from the status tokens. There is no info class: info is the container's own colors. The same classes and the same colors on both surfaces.
- `.ds-alert-icon` — The icon, an inline SVG with `aria-hidden="true"`. Each state has its own shape: a check, an “i”, a triangle, an octagon with a “!”; an “x” would read as a close control. Copy the icon element whole, attributes included: Lucide draws each “!” or “i” dot as a 0.01-unit path that only renders with `stroke-linecap="round"`. Without these attributes it renders as an empty hairline outline.
- `.ds-alert-content` — Holds the text. One or more `<p>` elements; a link inside it takes the alert’s own color.
- `.ds-alert-title` — The leading line, in bold. It names the situation, and it is what conveys the meaning for a reader who cannot see the icon or the color. Optional on a one-line alert. On a notice that changes how the whole page is read, such as a [withdrawn paper's](papers.md#withdrawn-papers), it is a heading one level below the page heading, and keeps the alert's size and color.

> Meets accessibility guidelines [WCAG 2.2 SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) Use of Color (Level A), [WCAG 2.2 SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) Contrast (Minimum) (Level AA), and [WCAG 2.2 SC 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) Status Messages (Level AA)

## Single line  (Modifiers)

Some messages are meant to be short and do not need lead-in text. Alerts can also be just a single line.

```html
<div role="status">   <!-- in the page from the start; the script puts the alert into it -->
  <div class="ds-alert ds-alert--success">
    <svg class="ds-alert-icon" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
    <div class="ds-alert-content">
      <p>Link copied to clipboard.</p>
    </div>
  </div>
</div>
```

- `.ds-alert-content` — One `<p>` and no `.ds-alert-title`. The sentence itself has to name the state, because there is no title to do it.

## Dismissible  (Modifiers)

The dismiss control, fully documented on [Buttons](buttons.md#the-close-control), should be used for non-essential messages that the user can ignore without impeding progress. Critical form errors should never be dismissible.

```html
<div class="ds-alert">
  <svg class="ds-alert-icon" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 16v-4"/>
    <path d="M12 8h.01"/>
  </svg>
  <div class="ds-alert-content">
    <p>Choosing the wrong category may delay announcement.</p>
  </div>
  <button type="button" class="ds-close">
    <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 6 6 18"/>
      <path d="m6 6 12 12"/>
    </svg>
    <span class="is-sr-only">Dismiss this message</span>
  </button>
</div>
```

- `.ds-close` — The dismiss control, documented on [Buttons](buttons.md#the-close-control). Put it last inside `.ds-alert`; the alert pushes it to the end of the row and it takes the alert’s color. Removing the alert from the page is the host’s job: the stylesheet gives the control no behavior.
- `.is-sr-only` — Required inside the control. The icon is `aria-hidden`, so without this span the button announces as “button” and nothing more.

> Meets accessibility guidelines [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A) and [WCAG 2.2 SC 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) Target Size (Minimum) (Level AA)

## Work in progress  (Modifiers)

When the reader has to wait for work that takes more than a moment, such as files being processed, an info alert says so, and a spinner takes the icon's place. The words say what is happening and what happens next. The spinner only shows that the work is still going on. When the work ends, the result takes the alert's place: a success or an error.

```html
<div role="status">   <!-- in the page from the start; the script puts the alert into it -->
  <div class="ds-alert">
    <svg class="ds-alert-icon ds-spinner" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
    <div class="ds-alert-content">
      <p class="ds-alert-title">Processing your files</p>
      <p>This can take a minute. This page updates when processing has finished.</p>
    </div>
  </div>
</div>
<div role="alert"></div>   <!-- in the page from the start, and empty; if the work fails, the script puts the error alert into it -->

<!-- for a small action, a line of text beside the control that started it -->
<p role="status">
  <svg class="ds-spinner" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
  Saving your changes
</p>
```

- `.ds-spinner` — On the inline SVG, the `loader-circle` [icon](icons.md), which is three quarters of a ring. It turns once a second. In an alert it goes on the icon, beside `.ds-alert-icon`, and takes the icon's size. In a line of text it is the height of a letter and takes the text's color. With reduced motion it stands still, and the words still say what is happening.
- `aria-hidden="true"` — On the SVG. A screen reader hears the words, never the spinner, so a spinner never stands alone: it always has words beside it.
- `role="status"` — On a container that is in the page as it loads. The script puts the alert, or the line of text, into it when the work starts, so a screen reader says it without moving focus. When the work succeeds, the script puts the result into it in place of the spinner. A page that reloads to show progress needs no role.
- `role="alert"` — On a second container, straight after the first, in the page as it loads and empty. When the work fails, the script empties the status container and puts the error into this one. An error cannot wait, so a screen reader says it at once, like every error alert. The error shows where the spinner was.

> Meets accessibility guidelines [WCAG 2.2 SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) Pause, Stop, Hide (Level A) and [WCAG 2.2 SC 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) Status Messages (Level AA). A spinner may keep turning only while real work is in progress. Nothing is in progress on this page, so each example stops after five seconds.

**Rule.** **Only for a wait the reader notices.** Work that ends within about a second shows no spinner: an alert that appears and goes at once is a distraction.

**Rule.** **Say what happens next.** “This page updates when processing has finished” tells the reader whether to wait, reload or come back later.

**Rule.** **The spinner goes when the work ends.** The result takes its place: a success alert, or an error alert that says what to do. A spinner that keeps turning after the work has ended, or failed, tells the reader to keep waiting.

**Rule.** **An alert for the page's main work, a line of text for a small action.** Processing files is what the page is for, so it gets the alert. Saving one setting gets a line of text beside the control.

## Several alerts of one kind  (Modifiers)

When several alerts of one kind would show in the same place, such as two successes after an upload, they share one alert: a title, then a bulleted list with one item for each. A reader then meets one alert of each kind, most severe first: error, warning, success, info. One alert on its own stays as it is, with no list.

```html
<div class="ds-alert ds-alert--warning">
  <svg class="ds-alert-icon" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <!-- Lucide icon paths -->
  </svg>
  <div class="ds-alert-content">
    <p class="ds-alert-title">2 warnings</p>
    <ul>
      <li>The scan marked 2 files as unused. Untick any file you want to keep.</li>
      <li>main.tex refers to figure3.pdf, which was not uploaded. Go back to <a href="…">Upload Files</a> to add it.</li>
    </ul>
  </div>
</div>

<!-- where the text of each alert cannot be rewritten: its title leads its item -->
<li><strong>A file is missing.</strong> main.tex refers to figure3.pdf, which was not uploaded.</li>
```

- `.ds-alert-title` — One title for the whole list. It names the situation when the items share one, such as “Upload complete”. When they do not, it is the kind and the count: “2 warnings”. Derive the count from the items.
- `<ul>` — One `<li>` for each alert that was joined, in the order they happened. Bullets, not numbers: the order means nothing. A [form's error summary](forms.md#alerts-in-forms) is the one numbered list, because each of its rows links to a field, in the order of the page.
- `<li>` — A plain sentence or two that stands on its own, with no title. This is the form to aim for. See [Writing the message](#writing-the-message).
- `<li><strong>` — The other form, for an app that gathers its alerts as they are raised and cannot rewrite them: each item keeps its own title as a bold lead, ending in a full stop, then its text. Use one form or the other across an app, not both.

> Meets accessibility guideline [WCAG 2.2 SC 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) Info and Relationships (Level A). A screen reader says how many items the list holds.

**Rule.** **Never mix kinds in one alert.** A warning inside a red alert, or a success inside a yellow one, takes the meaning away from the color and the icon. Two kinds make two alerts.

**Rule.** **Only alerts that share a place.** An alert that belongs beside the content it refers to stays there, and is not moved into a list at the top of the page.

## Rules

### Placement

The default position is at the top of the main content area, below the page title.

When possible, place alerts close to the content they refer to. This reduces cognitive load on our users.

Alerts live in the main content area, not tucked away in a sidebar.

We cannot expect a user to scroll up or down to catch a timely message. It either needs to appear in the area where they are working, or the page needs to scroll them to the area where the message appears.

- **Mark what needs attention where it is.** When some items in a set need attention, put a [status tag](tags.md) on each card or row, not an alert that lists the items, which the reader then has to find.

### Writing the message

- **Title:** Announce the situation in a few words, for example “No files found”.
- **Body:** What the user should do about it, for example “Check the contents of the tarball or zip.”
- **Links help:** When available, offer links inside the body that take the user to the next step.
- **Focus on action:** Stay focused on what the user needs to do, do not explain what went wrong internally. “Enter a complete email address” is better than “Validation failed”.
- **arXiv’s voice:** Plain, jargon-free, contraction-free, and we never blame the user. “The file failed to render” is better than “You uploaded a bad file”.
- **One row when possible:** Shorter is better. Alerts should not crowd out the content they are supporting.
- **In a list, each item stands on its own:** When [several alerts share one](#several-of-one-kind), write each item as a plain sentence or two that says what happened and what to do, without a title: “7 files were added to your submission.”

### Info alert or note

Both can hold a passage that is not a result, a warning or an error. What the reader has to do with it decides which one.

- **Info alert:** One thing worth knowing here, which needs no action. Reading is optional. It is short and has no label. For example: “Looking for the arXiv license? It is part of the Submission Agreement and does not need to be explicitly chosen.”
- **Note:** Guidance or a requirement for the task, to read before acting. It has a label that says what it is, and it can be longer. See [Notes](messages.md#notes).

### Accessibility essentials

- **Choose the role by state.** Put `role="status"` on a success or info alert: it is polite, and a screen reader announces it when idle. Put `role="alert"` on a warning or error alert: it is assertive, and a screen reader announces it immediately. Do not use `role="alert"` for anything that can wait.
- **Put the role on a container that is already in the page.** A screen reader announces a change inside a region it already knows; a new element that arrives with its role and its text together is often not announced. Write an empty container with the role where the alert will appear, and put the alert into it when the action is done.
- **No role on an alert that is in the page as it loads, or that focus moves to.** A role announces a change, and a screen reader does not reliably announce an alert that was there from the start, such as the warning on an older version of a paper. Put that alert where the reader meets it early, straight after the page heading. An alert that focus moves to, such as a [form's error summary](forms.md#alerts-in-forms), needs no role either: focus already makes it heard.
- **Announce the result of an action.** Copy, Permalink and the theme control change nothing a reader can see: see [Show that something was copied](action-feedback.md).
- **Say the state in words.** The icon is `aria-hidden="true"` and the color is invisible to a screen reader, so the title or the first words of the message must convey the meaning: “Could not load the PDF”, not “Oops”.
- **Copy the icon whole.** Each state has its own icon shape, and the shape is part of the meaning. Copy the `<svg>` element with every attribute it has: the “i” and “!” dots are drawn as tiny paths that only render with `stroke-linecap="round"`, and without it the icon is an empty outline.
- **Name the dismiss control.** The `.ds-close` button needs a `<span class="is-sr-only">` that says what it dismisses, such as “Dismiss this message”. Do not use `title` or `aria-label` for this, because page translation tools skip attributes.
- **Put focus somewhere after a dismiss.** Removing the alert removes the focused button with it. Move focus to the element just before where the alert was, so a keyboard user is not dropped back to the top of the page.

## Spec

### Status tokens

The complete list of status tokens and color values.
