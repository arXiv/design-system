---
page: forms.html
title: "Forms & validation"
summary: "The design system supports highly accessible forms with robust validation display options."
stylesheet: design-system.css
components:
  - id: fields
    title: "Fields"
    summary: "A field is a label (for example, Email address), a control (for example, input field, checkbox), optional help text, and a slot for an error, warning or info message. That order never changes. Labels sit above their controls, and related fields group by spacing rather than boxes."
    classes:
      - name: ".ds-form"
        does: "Wraps the fields. Half-width fields share a line, a full-width one takes its own, and anything that is not a field takes a whole row. Optional: a plain `<form>` stacks every field."
      - name: ".ds-field"
        does: "Wraps one label, control, hint and message, in that order, and supplies the spacing between fields."
      - name: ".ds-label"
        does: "The label. Always present, always above the control, and always tied to it with `for`."
      - name: ".label-optional"
        does: "On the label of an *optional* field, holding the word `(optional)`. Required fields have no marker; they take `required` and `aria-required=\"true\"` on the control instead."
      - name: ".ds-input"
        does: "The control. Goes on `input`, `select` and `textarea` alike."
      - name: ".ds-hint"
        does: "Help text, after the control. Give it an `id` and name it in the control's `aria-describedby`. Say what good input looks like *before* someone gets it wrong. Every hint sits 4px from what it describes."
      - name: "<fieldset>, <legend class=\"ds-label\">"
        does: "A group of controls that answer one question, such as a radio group: a `<fieldset class=\"ds-field\">` whose `<legend>` asks it, then one `.ds-check` per option, each with `type=\"radio\"` and the same `name`. The base styles take away the browser's box. Keep the legend short: a screen reader may read it before every option. A hint for the whole group goes right after the legend, before the options, so it is read before choosing, and an error for the whole group goes after that hint. Name both in the fieldset's `aria-describedby`. See [Validation](#validation) for a group with a message of its own."
      - name: ".ds-check"
        does: "A checkbox or radio row: a `<label>` holding the native control and a `<span>` with the text. The whole label is the target. An option's own hint goes right after it and lines up with its text; name it in the input's `aria-describedby`."
      - name: "<hr>, .ds-btn-group--end"
        does: "The action row ends the form, with the primary action last. In a stepped form it is [`.ds-btn-group--split`](buttons.md#modifiers): Back at the start, Continue at the end. A bare `<hr>` before the row sets the form's own action apart from the fields and from any buttons inside the form, such as Upload or Add: the rule is 24px below the content and the buttons 16px below the rule. The reason an action is unavailable goes under the row as a `.ds-hint`, at the end (see [Tooltip](#tooltip))."
    notes:
      - "Field widths are set by the type of control, on the assumption that the element already tells you about how much someone will type. If you need to override a default width, two classes are available (see [Field width](#field-width))."
  - id: compact-form
    title: "Compact form"
    summary: "A normal form is the main content of the page, or an important part of it. A compact form supports the main content: it changes the view or controls part of it, such as a filter, or it is a small form beside it, such as a signup in a sidebar. A supporting form that needs long text or detailed help stays a normal form."
    classes:
      - name: ".ds-form--compact"
        does: "On the `<form>`. Puts the controls and the button on one row, and makes each field compact. When the form's container is narrow, the labels make one column and the fields another."
      - name: "<label>"
        does: "Each control sits inside its own label, the label's words before it. No wrapper class is needed."
      - name: ".ds-btn-compact"
        does: "The button. Secondary when it changes the view, such as Apply; primary when sending the form is the form's job."
      - name: ".ds-card-bar"
        does: "The header bar of the set the form changes. See [Cards with a header bar](cards.md#cards-with-a-header-bar)."
      - name: ".ds-form--compact"
        does: "With joined controls, the joined input takes the spare width of the row. Anything after the button goes on the line below: a message first, then secondary options, such as Show abstracts and the settings for the results (compact selects for order and results per page). A link to another page, such as Advanced search, sits at the end of that line."
      - name: ".ds-input-group"
        does: "Joins the controls that make one input, such as a search term and the field it searches. The text input takes the spare width and the select takes what it needs. Joined controls and the button after them keep the full size, because they are the form's main input."
      - name: ".field-error"
        does: "A message goes directly after the button and shows under the row, so the button stays beside the field. The rest follows [Validation](#validation)."
      - name: ".is-sr-only"
        does: "On each `<label>` when a heading or the button already says what the form does. The label is read out and not shown."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) Labels or Instructions (Level A)"
    rules:
      - "**Use it for a form that supports the main content.** A form with long text or detailed help uses the standard fields."
      - "**Every control has a label beside it.** Hide it with `.is-sr-only` only when a heading or the button says what the form does. Never use a placeholder as the label."
      - "**The button names the action.** “Search” or “Apply”, not “Go” or “Submit”."
      - "**Keep Apply when a change reloads the page, or when the form has several fields.** A reader expects a change of page only when they ask for it. Leave Apply out only when the page updates in place, and keep a submit button for a page without script."
      - "**Join only the controls that make one input.** Controls that could be filled in separately stay separate."
      - "**Secondary options go below the row.** A checkbox or a link there never moves the button away from its field."
      - "**On a narrow screen the form is one short column.** Labels in one column, fields in the other. With joined controls, the joined controls share one row and the button takes its own line."
      - "**On a touch screen every target is 44px.** A compact field and a compact button keep their drawn size; the target reaches, unseen, above and below. Typed text is 16px, so the page does not zoom when a field takes focus."
  - id: validation
    title: "Validation"
    summary: "Fields can be in three possible states: normal, validated, or disabled. Validation styles change based on the error [disposition](#disposition-tiers), that is, its severity."
    classes:
      - name: ".is-invalid"
        does: "On the control, for the error tier. Pair with `aria-invalid=\"true\"`."
      - name: ".is-warning"
        does: "On the control, for the warning tier. No `aria-invalid`: the value is accepted."
      - name: ".is-info"
        does: "On the control, for the info tier: arXiv changed the value and is telling the author. No `aria-invalid`."
      - name: ".field-error, .field-warning, .field-info"
        does: "The message, **after** the control and after the hint when there is one, one class per tier. Needs an `id` that the control's `aria-describedby` names. Write the message, and add its `id` to `aria-describedby`, only while it applies: a screen reader reads a described message even when it is hidden."
      - name: ".field-messages"
        does: "An `<ol>` when one field has several problems. Each `<li>` takes its own tier class, and the list takes the `id` the control points at. The control takes the class of the worst tier in the list."
      - name: "[disabled]"
        does: "On the control. The label and hint stay; the control grays out and leaves the tab order. For a control that could explain why it is unavailable, prefer `aria-disabled=\"true\"`, which looks the same; on a field, pair it with `readonly`, because `aria-disabled` alone does not stop typing. A checkbox or radio has no `readonly`: the page's script cancels the click while the control is locked. Its box and its label gray out the same way with either attribute, and a ticked one keeps its mark. See the accessibility essentials."
      - name: "aria-describedby=\"hb-h hb-m\""
        does: "Names the hint first, then the message, so a screen reader reads them in the order they appear."
      - name: ".field-error, .field-warning, .field-info"
        does: "The group's own message, after the legend and after the group's hint when there is one, before the options. A line then runs down the side of the whole group, in the color of the message's tier. The three tiers work the same way, and only the color differs. With several messages (`.field-messages`) the line takes the worst tier. No option takes `.is-invalid`, `.is-warning`, `.is-info` or `aria-invalid`: none of them is the problem, and marking the first one says that it is."
      - name: "role=\"radiogroup\", aria-required=\"true\""
        does: "On the `<fieldset>` of a required group of radio buttons, and no `required` on the options. Required belongs to the question, not to one answer. With `required` on an option, Chrome reports every option that is not chosen as invalid from the moment the page loads. The legend still names the group. A group that may be left empty takes neither attribute."
      - name: "[aria-describedby]"
        does: "On the `<fieldset>`, naming the hint first when there is one, then the message, so a screen reader reads them with the question."
      - name: ".is-sr-only"
        does: "The word “Error:” or “Warning:” at the start of the message. A group of checkboxes cannot take `aria-invalid` as a single control can, so the message of every group says its tier in words. An info message says what changed and needs no prefix."
      - name: "[novalidate]"
        does: "On the `<form>`. The browser's own check stops at the first problem and puts its bubble on one control. On a group that is the first option, which then looks like the problem. The page shows every problem itself, in the [summary](#alerts-in-forms) and at each field. Keep `required` and `aria-required=\"true\"` on every single control that is required: a screen reader still says so."
    notes:
      - "Meets accessibility guidelines [WCAG 2.2 SC 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) Error Identification (Level A) and [WCAG 2.2 SC 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) Error Suggestion (Level AA)"
      - "Meets accessibility guidelines [WCAG 2.2 SC 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) Error Identification (Level A) and [WCAG 2.2 SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) Use of Color (Level A)"
  - id: alerts-in-forms
    title: "Alerts in forms"
    summary: "Repeat the problems below the page heading using an alert component. Errors are grouped into alerts by disposition (error, warning, info) and are not mixed. Each alert holds an ordered list of items. See [Alerts](alerts.md) for full documentation. Below is an example of using an alert specifically for validation."
    classes:
      - name: ".ds-alert--error, .ds-alert--warning, .ds-alert"
        does: "One alert per severity, never a mixed one: red has to mean “you cannot proceed”, and a non-blocking item inside a red alert destroys that. Two problems of two severities means two alerts, in severity order. A warning summary is the same construction in `.ds-alert--warning`, and an automatic change is a bare `.ds-alert`, which is the info state. No role: focus moves to the summary, and that is what makes a screen reader read it. See [Alerts](alerts.md) for the four severities and their markup."
      - name: "tabindex=\"-1\""
        does: "On the summary, so a script can move focus to it when a submit fails, whether a script showed the summary or the server sent the page back with it. A `<div>` cannot take focus without it, and the `-1` keeps it out of the tab order."
      - name: ".ds-alert-title"
        does: "Includes the count. The body under it says what that severity means for the reader: whether they may continue."
      - name: "<ol>"
        does: "One row per problem, each an `<a>` linking to its field. Rows repeat the field name even when several name the same field: without it the reader cannot tell whether three problems mean one field to visit or three. Derive every count and every row from the field results; a summary written by hand can disagree with the fields it describes, and eventually will. A row for a group of options links to the group's first option, so focus lands inside the group."
  - id: switch
    title: "Switch"
    summary: "A boolean that applies the moment it is flipped. If the change needs a Save step then use a checkbox, not a switch."
    classes:
      - name: ".ds-switch"
        does: "The `<label>` that wraps the whole control. The visible text goes inside it, because that is what names the switch; a switch with only a heading beside it has no accessible name."
      - name: "role=\"switch\""
        does: "On the checkbox input. With it a screen reader says “on” and “off”; without it, “checkbox, checked”. The input stays a real checkbox, so the keyboard behavior, the state and the form value are native and it works with no JavaScript."
      - name: ".ds-switch-track, .ds-switch-thumb"
        does: "The drawn background and the thumb that moves across it. Both required, nested as shown, directly after the input. Only the background fill changes with the state: the Border color when off, the accent when on (Open Blue public, Access Lime inside `.ds-internal`). The Strong Border edge and the Repository Brown thumb stay the same in both states and both themes."
      - name: ".ds-switch-label"
        does: "The visible text. Its color follows the state; nothing else about it changes."
      - name: "[disabled]"
        does: "On the input. The background and the label gray out together."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A)"
  - id: segmented-control
    title: "Segmented control"
    summary: "An exclusive choice rendered as adjacent buttons, for a decision where every option should stay visible. Two to four options; past that it is a `<select>` or a radio group, because a row of six buttons stops being scannable and starts being a wall."
    classes:
      - name: ".ds-seg"
        does: "A `<fieldset>` holding two to four `.ds-seg-btn`."
      - name: "<legend>"
        does: "Required. It is the group's accessible name: without it a screen reader announces three buttons and never says what they decide. Hide it with `.is-sr-only` when the surrounding text already says it; hide it, do not omit it."
      - name: ".ds-seg-btn"
        does: "One option: a `<label>` holding a native `<input type=\"radio\">`, all with one `name`. A radio group, drawn as joined buttons: the browser keeps one option selected, the arrow keys move between them, and it works without JavaScript. The form it belongs to saves the choice; where the choice acts at once, a script listens for the change."
      - name: ".ds-seg-btn--positive, .ds-seg-btn--negative"
        does: "Accept and reject; a bare `.ds-seg-btn` is informational. They take the success, info and error tokens and mean the same thing those mean everywhere else; they are not free colors to pick from, and they flip for dark mode with the rest of the status palette."
      - name: "[checked]"
        does: "On the selected option's radio. The stylesheet draws the selected option from it, so no class and no script are needed, and a screen reader says which one is selected. Undecided is no radio checked."
    notes:
      - "Nothing is selected until something is selected: the undecided example is the resting state of a decision nobody has made yet, and it is a real state, not a bug to hide by pre-selecting the middle option."
  - id: reorderable-list
    title: "Reorderable list"
    summary: "A short list whose items and order the reader sets, such as the files to compile, in order. Each row has its control, then Move up, Move down and Remove. A button under the list adds a row."
    classes:
      - name: ".ds-reorder-list"
        does: "An `<ol>`, because the order means something. One `<li>` for each item: the control, then the three buttons. Rows are 8px apart, and the button that adds a row is 8px under the list. Where the list is under 320px wide, the buttons sit under their control, at the end. Add `reorder-list.js` once per page: it moves, removes and adds rows, keeps the labels and button names true, and moves focus and announces each change."
      - name: "role=\"list\""
        does: "On the `<ol>`. The list has no numbers on screen, and Safari stops announcing a list without markers as a list unless the role is stated."
      - name: "<fieldset>, <legend>"
        does: "Around the list and its button. The legend is the question the list answers, and the group's name. The hint goes after the legend and is named in the fieldset's `aria-describedby`."
      - name: "[data-position]"
        does: "An empty `<span>` where the row's number goes, so each control has a label of its own: Top-level file 1, Top-level file 2. The script fills it in and keeps it right as rows move."
      - name: "data-move=\"up\", data-move=\"down\", [data-remove]"
        does: "The three buttons, as text-only icon buttons. Each has an `.is-sr-only` name that says which item it acts on. Remove is an x, as on a tag: it takes the item off the list and deletes nothing."
      - name: "[data-item]"
        does: "A `<span>` inside a button's name where the item goes. The script fills it with what the row's control holds, and changes it when the reader chooses something else. While the control is empty, it holds the control's label."
      - name: "aria-disabled=\"true\""
        does: "On a button that cannot act: Move up on the first row, Move down on the last, and Remove while one row is left. The button stays in place, so the buttons in every row line up and focus is not lost when a row reaches the top. The script sets it; write it in the HTML too, so that it is right before the script runs."
      - name: "type=\"submit\""
        does: "On every button, with a `name` and a `value`. Without JavaScript each button submits the form, and the server returns the page with the change made. With it, the script makes each one `type=\"button\"` and makes the change in the page."
      - name: "<button class=\"is-sr-only\" type=\"submit\">"
        does: "A copy of the form's main action, first in the form. Enter in a text field presses the first submit button in the form. With the script that is the form's own action, because the list's buttons are no longer submit buttons. Two kinds of form need the copy: one that has to work without JavaScript, where the first submit button is the first row's Move up, and one whose Add button has no template and so still submits. The copy is hidden from view with `.is-sr-only`, out of the tab order with `tabindex=\"-1\"`, and hidden from a screen reader with `aria-hidden=\"true\"`. The button a reader sees stays where it is."
      - name: "<template>"
        does: "The row a new item starts from, as the first child of the list. The script copies it and gives each `id` in the copy a number of its own. Without a template, the Add button submits the form."
      - name: "[data-add], aria-controls"
        does: "On the button that adds a row, naming the list's `id`. It is a compact button with a plus icon and a label that says what is added. Focus moves to the new row's control."
    notes:
      - "Buttons and not dragging, so the order can be set with a keyboard or with one finger. Meets accessibility guideline [WCAG 2.2 SC 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) Dragging Movements (Level AA)"
  - id: tooltip
    title: "Tooltip"
    summary: "A short explanation attached to a control, on hover and on focus. The lighter half of the popover family: no title, no close button, and never content that exists nowhere else."
    classes:
      - name: ".ds-tooltip-host"
        does: "Wraps the trigger and the bubble, and positions the bubble. It sits beside the `<label>`, never inside it: a label forwards clicks to the control it names, so a button nested in one is a button whose clicks land somewhere else."
      - name: ".ds-label-row"
        does: "Puts a label and its tooltip trigger on one line, in place of the label's own spacing. The icon trigger inside it is compact and still clears the 24px target."
      - name: "aria-describedby=\"tip-doi\""
        does: "On the trigger, naming the tooltip's `id`. The tooltip describes the control and is never its accessible name: a name that only appears on hover is a name most people never get, so an icon trigger has an `.is-sr-only` label of its own, as above."
      - name: ".ds-tooltip"
        does: "The bubble, with `role=\"tooltip\"` and the `id`. It opens downward and toward the inline end, on hover and on focus, with no JavaScript. Escape must close it without moving focus, which CSS cannot do: a listener sets `hidden` on it, and clears it when the pointer or focus arrives again. `tooltip.js` does this, once per page. Without JavaScript, the tooltip still closes when the pointer or focus moves away, and Escape does not close it."
      - name: ".ds-tooltip-body"
        does: "The text. Short, and never content that exists nowhere else."
      - name: "aria-disabled=\"true\""
        does: "On an unavailable action that explains itself. The reason goes in a tooltip by default, because it takes no room and does not move the layout. Use `aria-disabled`, not `disabled`: a disabled button cannot take focus, so a keyboard user would never reach the reason. The script must ignore clicks while it is set."
      - name: ".ds-tooltip--end"
        does: "For a host that always sits at the trailing edge of its container, like the Continue button above: the bubble opens back toward the start. Anywhere else, including a tag in a row that wraps, `tooltip.js` slides the bubble back onto the screen when it would cross an edge. Both directions use logical properties, so both are correct in a right-to-left script."
      - name: ".ds-hint"
        does: "Where there is room, the reason sits under the actions as help text instead of in a tooltip. Give it an `id` and name it in the button's `aria-describedby`. It lines up with the end of the row, under the primary action."
    notes:
      - "Not for anything required: if the reader must have it to fill the field in, it is help text under the control, not a tooltip."
  - id: field-width
    title: "Field width"
    group: "Modifiers"
    summary: "Default field widths are set to follow the expected amount of content and are an important clue for users as to what is expected in any given field. Widths will generally not need any manual adjustment but two overrides exist just in case: `.ds-field--short` and `.ds-field--full`."
    classes:
      - name: ".ds-field--short"
        does: "Caps the field at 11rem, for a code, an identifier or a year."
      - name: ".ds-field--full"
        does: "Releases the cap, for something that genuinely wants the whole measure."
rules:
  - "What each tier means for the person filling the form in."
  - "**Labels go above the control.** A label-left, field-right layout gives a ragged edge and reads badly on a phone."
  - "**Group related content with spacing**, not by adding more bordered divs. If spacing is insufficient then the form might be calling for subsections or to be broken up into different pages."
  - "**The action row is right-aligned**, with the primary action button (Save, Continue, etc.) the last one on the right. On long forms, consider repeating it at the top so the user does not need to scroll as much."
  - "**Disabled, not missing.** An action that is unavailable renders disabled, with the reason in a tooltip, or as help text under the actions where there is room (see [Tooltip](#tooltip)). The reader can see it exists and is not left wondering what is happening."
  - "**Every control has a label.** Put a real `<label for>` on every control, pointing at the control's `id`. Hide it with `.is-sr-only` when there is no room for it; do not leave it out."
  - "**Mark the optional fields, not the required ones.** Put `(optional)` inside the visible label of an optional field. Put `required` and `aria-required=\"true\"` on every required control: required fields have no visual marker, so this pair is the only signal a screen reader gets. A required group of radio buttons takes `role=\"radiogroup\"` and `aria-required=\"true\"` on its `<fieldset>` instead, and nothing on the options. Never put either word in `aria-label` or `title`."
  - "**Connect every hint and message to its control.** Give each `.ds-hint` and each message an `id`, and list them in the control's `aria-describedby`. Without that a screen reader announces the field and nothing else. A message is in the page, and named there, only while it applies; a hidden message that is still named is read out on a valid field."
  - "**Use `aria-invalid` for errors only.** Set `aria-invalid=\"true\"` on a control in the error tier and remove it when the error clears. A warning is not invalid, and an info message is not a problem at all."
  - "**Say the tier in words.** Color and a border are never the only signal (WCAG 1.4.1). The message says what is wrong or what changed, or includes a visually hidden “Error:” or “Warning:” prefix."
  - "**Validate on submit, then move focus.** Do not tell someone they are wrong while they are still typing. Once a field is invalid, re-check it on every `input` event so the error clears the moment it is fixed. When submission fails, move focus to the summary, so a screen reader reads the count and the list before anything else, or to the first invalid field when the form has no summary, such as a compact form."
  - "**Name the failure in the page title, and give the summary no role.** When the server sends the page back with errors, the page's `<title>` starts with “Error:”, the first thing a screen reader announces on the new page. Focus already makes the summary heard, and a role on an alert that is in the page as it loads is not reliably announced (see [Alerts](alerts.md))."
  - "**Prefer `aria-disabled` to `disabled` for a control that could explain itself.** `disabled` leaves the tab order entirely, so a user who cannot proceed finds nothing there and no reason why. The two must look identical."
  - "**A list the reader reorders keeps focus and says what happened.** After Move up or Move down, focus stays on the button that was pressed, and a status message gives the item's new position. After Remove, focus moves to Remove on the row that took its place. Each button's name says which item it acts on. `reorder-list.js` does all of this; a page that makes the change on the server puts focus back the same way when it returns."
---

# Forms & validation

The design system supports highly accessible forms with robust validation display options.

Load `design-system.css`; internal tools also load `internal-tools.css` and put
`class="ds-internal"` on `<html>`. Every class below is in tier 1 unless it says otherwise.

## Fields

A field is a label (for example, Email address), a control (for example, input field, checkbox), optional help text, and a slot for an error, warning or info message. That order never changes. Labels sit above their controls, and related fields group by spacing rather than boxes.

```html
<form class="ds-form">
  <div class="ds-field">
    <label class="ds-label" for="f-email">Email address</label>
    <input class="ds-input" id="f-email" type="email" required aria-required="true" aria-describedby="f-email-hint" value="e.vasquez@example.edu">
    <p class="ds-hint" id="f-email-hint">Used only to confirm your submission.</p>
  </div>
  <div class="ds-field">
    <label class="ds-label" for="f-cat">Primary category</label>
    <select class="ds-input" id="f-cat" required aria-required="true">
      <option>hep-th — High Energy Physics – Theory</option>
      <option>math.CO — Combinatorics</option>
      <option>physics.optics — Optics</option>
    </select>
  </div>
  <div class="ds-field ds-field--short">
    <label class="ds-label" for="f-orcid">ORCID iD<span class="label-optional">(optional)</span></label>
    <input class="ds-input" id="f-orcid" type="text" placeholder="0000-0000-0000-0000">
  </div>
  <fieldset class="ds-field">
    <legend class="ds-label">License</legend>
    <label class="ds-check"><input type="radio" name="license" value="cc-by" checked><span>CC BY 4.0</span></label>
    <label class="ds-check"><input type="radio" name="license" value="cc-by-sa"><span>CC BY-SA 4.0</span></label>
    <label class="ds-check"><input type="radio" name="license" value="arxiv"><span>arXiv non-exclusive license</span></label>
  </fieldset>
  <label class="ds-check">
    <input type="checkbox" checked>
    <span>Email me when the moderators respond</span>
  </label>
  <hr>
  <div class="ds-btn-group ds-btn-group--end">
    <button class="ds-btn ds-btn-text" type="button">Cancel</button>
    <button class="ds-btn ds-btn-primary" type="submit">Save changes</button>
  </div>
</form>
```

- `.ds-form` — Wraps the fields. Half-width fields share a line, a full-width one takes its own, and anything that is not a field takes a whole row. Optional: a plain `<form>` stacks every field.
- `.ds-field` — Wraps one label, control, hint and message, in that order, and supplies the spacing between fields.
- `.ds-label` — The label. Always present, always above the control, and always tied to it with `for`.
- `.label-optional` — On the label of an *optional* field, holding the word `(optional)`. Required fields have no marker; they take `required` and `aria-required="true"` on the control instead.
- `.ds-input` — The control. Goes on `input`, `select` and `textarea` alike.
- `.ds-hint` — Help text, after the control. Give it an `id` and name it in the control's `aria-describedby`. Say what good input looks like *before* someone gets it wrong. Every hint sits 4px from what it describes.
- `<fieldset>, <legend class="ds-label">` — A group of controls that answer one question, such as a radio group: a `<fieldset class="ds-field">` whose `<legend>` asks it, then one `.ds-check` per option, each with `type="radio"` and the same `name`. The base styles take away the browser's box. Keep the legend short: a screen reader may read it before every option. A hint for the whole group goes right after the legend, before the options, so it is read before choosing, and an error for the whole group goes after that hint. Name both in the fieldset's `aria-describedby`. See [Validation](#validation) for a group with a message of its own.
- `.ds-check` — A checkbox or radio row: a `<label>` holding the native control and a `<span>` with the text. The whole label is the target. An option's own hint goes right after it and lines up with its text; name it in the input's `aria-describedby`.
- `<hr>, .ds-btn-group--end` — The action row ends the form, with the primary action last. In a stepped form it is [`.ds-btn-group--split`](buttons.md#modifiers): Back at the start, Continue at the end. A bare `<hr>` before the row sets the form's own action apart from the fields and from any buttons inside the form, such as Upload or Add: the rule is 24px below the content and the buttons 16px below the rule. The reason an action is unavailable goes under the row as a `.ds-hint`, at the end (see [Tooltip](#tooltip)).

> Field widths are set by the type of control, on the assumption that the element already tells you about how much someone will type. If you need to override a default width, two classes are available (see [Field width](#field-width)).

## Compact form

A normal form is the main content of the page, or an important part of it. A compact form supports the main content: it changes the view or controls part of it, such as a filter, or it is a small form beside it, such as a signup in a sidebar. A supporting form that needs long text or detailed help stays a normal form.

```html
<div class="ds-card">
  <div class="ds-card-bar">
    <form class="ds-form--compact" method="get" action="…" aria-label="Filter submissions">
      <label>Group <select class="ds-input" name="group">…</select></label>
      <label>Sort by <select class="ds-input" name="order">…</select></label>
      <button class="ds-btn ds-btn-compact" type="submit">Apply</button>
    </form>
  </div>
  <div class="ds-table-scroll" …><table class="ds-table">…</table></div>
</div>
```

- `.ds-form--compact` — On the `<form>`. Puts the controls and the button on one row, and makes each field compact. When the form's container is narrow, the labels make one column and the fields another.
- `<label>` — Each control sits inside its own label, the label's words before it. No wrapper class is needed.
- `.ds-btn-compact` — The button. Secondary when it changes the view, such as Apply; primary when sending the form is the form's job.
- `.ds-card-bar` — The header bar of the set the form changes. See [Cards with a header bar](cards.md#cards-with-a-header-bar).

```html
<form class="ds-form--compact" method="get" action="forms.html#compact-form" role="search" aria-label="Search arXiv">
  <div class="ds-input-group">
    <label class="is-sr-only" for="cf-query">Search term</label>
    <input class="ds-input" id="cf-query" name="query" type="search" value="gravitational lensing">
    <label class="is-sr-only" for="cf-field">Field to search</label>
    <select class="ds-input" id="cf-field" name="searchtype"><option>All fields</option><option>Title</option><option>Author(s)</option><option>Abstract</option></select>
  </div>
  <button class="ds-btn ds-btn-primary" type="submit">Search</button>
  <label class="ds-check"><input type="checkbox" name="abstracts" value="show" checked><span>Show abstracts</span></label>
  <label>Sort by <select class="ds-input" name="order"><option>Newest announced</option><option>Relevance</option></select></label>
  <label>Per page <select class="ds-input" name="size"><option>25</option><option selected>50</option><option>100</option></select></label>
  <a href="forms.html#compact-form">Advanced search</a>
</form>
```

- `.ds-form--compact` — With joined controls, the joined input takes the spare width of the row. Anything after the button goes on the line below: a message first, then secondary options, such as Show abstracts and the settings for the results (compact selects for order and results per page). A link to another page, such as Advanced search, sits at the end of that line.
- `.ds-input-group` — Joins the controls that make one input, such as a search term and the field it searches. The text input takes the spare width and the select takes what it needs. Joined controls and the button after them keep the full size, because they are the form's main input.
- `.field-error` — A message goes directly after the button and shows under the row, so the button stays beside the field. The rest follows [Validation](#validation).
- `.is-sr-only` — On each `<label>` when a heading or the button already says what the form does. The label is read out and not shown.

> Meets accessibility guideline [WCAG 2.2 SC 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) Labels or Instructions (Level A)

**Rule.** **Use it for a form that supports the main content.** A form with long text or detailed help uses the standard fields.

**Rule.** **Every control has a label beside it.** Hide it with `.is-sr-only` only when a heading or the button says what the form does. Never use a placeholder as the label.

**Rule.** **The button names the action.** “Search” or “Apply”, not “Go” or “Submit”.

**Rule.** **Keep Apply when a change reloads the page, or when the form has several fields.** A reader expects a change of page only when they ask for it. Leave Apply out only when the page updates in place, and keep a submit button for a page without script.

**Rule.** **Join only the controls that make one input.** Controls that could be filled in separately stay separate.

**Rule.** **Secondary options go below the row.** A checkbox or a link there never moves the button away from its field.

**Rule.** **On a narrow screen the form is one short column.** Labels in one column, fields in the other. With joined controls, the joined controls share one row and the button takes its own line.

**Rule.** **On a touch screen every target is 44px.** A compact field and a compact button keep their drawn size; the target reaches, unseen, above and below. Typed text is 16px, so the page does not zoom when a field takes focus.

## Validation

Fields can be in three possible states: normal, validated, or disabled. Validation styles change based on the error [disposition](#disposition-tiers), that is, its severity.

```html
<div class="ds-field ds-field--full">
  <label class="ds-label" for="v3">Abstract</label>
  <input class="ds-input is-invalid" id="v3" type="text" aria-invalid="true" aria-describedby="v3-m" value="<br>Our analysis introduces">
  <p class="field-error" id="v3-m">Remove the HTML markup <code><br></code>.</p>
</div>

<div class="ds-field ds-field--full">
  <label class="ds-label" for="v4">ACM classification<span class="label-optional">(optional)</span></label>
  <input class="ds-input is-warning" id="v4" type="text" aria-describedby="v4-m" value="s 25">
  <p class="field-warning" id="v4-m">This does not look like an ACM code. Expected form: <code>F.2.2</code>.</p>
</div>

<div class="ds-field ds-field--full">
  <label class="ds-label" for="m1">Abstract</label>
  <textarea class="ds-input is-invalid" id="m1" rows="3" aria-invalid="true" aria-describedby="m1-m">Abstract: We study the convergence of stochastic gradient methods.<br>Data at https://example.org/sgd.</textarea>
  <ol class="field-messages" id="m1-m">
    <li class="field-error">Do not begin the abstract with the word “Abstract”.</li>
    <li class="field-error">Remove the HTML markup <code><br></code>.</li>
    <li class="field-warning">Font commands are not processed and appear literally.</li>
    <li class="field-warning">Add a space between a URL and the punctuation after it.</li>
  </ol>
</div>
```

- `.is-invalid` — On the control, for the error tier. Pair with `aria-invalid="true"`.
- `.is-warning` — On the control, for the warning tier. No `aria-invalid`: the value is accepted.
- `.is-info` — On the control, for the info tier: arXiv changed the value and is telling the author. No `aria-invalid`.
- `.field-error, .field-warning, .field-info` — The message, **after** the control and after the hint when there is one, one class per tier. Needs an `id` that the control's `aria-describedby` names. Write the message, and add its `id` to `aria-describedby`, only while it applies: a screen reader reads a described message even when it is hidden.
- `.field-messages` — An `<ol>` when one field has several problems. Each `<li>` takes its own tier class, and the list takes the `id` the control points at. The control takes the class of the worst tier in the list.
- `[disabled]` — On the control. The label and hint stay; the control grays out and leaves the tab order. For a control that could explain why it is unavailable, prefer `aria-disabled="true"`, which looks the same; on a field, pair it with `readonly`, because `aria-disabled` alone does not stop typing. A checkbox or radio has no `readonly`: the page's script cancels the click while the control is locked. Its box and its label gray out the same way with either attribute, and a ticked one keeps its mark. See the accessibility essentials.

```html
<div class="ds-field ds-field--full">
  <label class="ds-label" for="hb">ACM classification<span class="label-optional">(optional)</span></label>
  <input class="ds-input is-warning" id="hb" type="text" aria-describedby="hb-h hb-m" value="s 25">
  <p class="ds-hint" id="hb-h">Example: <code>F.2.2; I.2.7</code></p>
  <p class="field-warning" id="hb-m">This does not look like an ACM code. Expected form: <code>F.2.2</code>.</p>
</div>
```

- `aria-describedby="hb-h hb-m"` — Names the hint first, then the message, so a screen reader reads them in the order they appear.

```html
<form class="ds-form" action="…" method="post" novalidate>
  <fieldset class="ds-field ds-field--full" role="radiogroup" aria-required="true" aria-describedby="license-m">
    <legend class="ds-label">License</legend>
    <p class="field-error" id="license-m"><span class="is-sr-only">Error: </span>Choose a license, or choose not to add one.</p>
    <label class="ds-check"><input type="radio" name="license" id="license-1" value="cc-by"><span>CC BY 4.0</span></label>
    <label class="ds-check"><input type="radio" name="license" value="cc-by-sa"><span>CC BY-SA 4.0</span></label>
    <label class="ds-check"><input type="radio" name="license" value="none"><span>No additional license</span></label>
  </fieldset>
</form>

<!-- a warning or an info message: the same, with only the class of the message changed -->
<p class="field-warning" id="cross-m"><span class="is-sr-only">Warning: </span>3 categories is more than most papers need. Keep only the ones that fit.</p>
```

- `.field-error, .field-warning, .field-info` — The group's own message, after the legend and after the group's hint when there is one, before the options. A line then runs down the side of the whole group, in the color of the message's tier. The three tiers work the same way, and only the color differs. With several messages (`.field-messages`) the line takes the worst tier. No option takes `.is-invalid`, `.is-warning`, `.is-info` or `aria-invalid`: none of them is the problem, and marking the first one says that it is.
- `role="radiogroup", aria-required="true"` — On the `<fieldset>` of a required group of radio buttons, and no `required` on the options. Required belongs to the question, not to one answer. With `required` on an option, Chrome reports every option that is not chosen as invalid from the moment the page loads. The legend still names the group. A group that may be left empty takes neither attribute.
- `[aria-describedby]` — On the `<fieldset>`, naming the hint first when there is one, then the message, so a screen reader reads them with the question.
- `.is-sr-only` — The word “Error:” or “Warning:” at the start of the message. A group of checkboxes cannot take `aria-invalid` as a single control can, so the message of every group says its tier in words. An info message says what changed and needs no prefix.
- `[novalidate]` — On the `<form>`. The browser's own check stops at the first problem and puts its bubble on one control. On a group that is the first option, which then looks like the problem. The page shows every problem itself, in the [summary](#alerts-in-forms) and at each field. Keep `required` and `aria-required="true"` on every single control that is required: a screen reader still says so.

> Meets accessibility guidelines [WCAG 2.2 SC 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) Error Identification (Level A) and [WCAG 2.2 SC 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) Error Suggestion (Level AA)

> Meets accessibility guidelines [WCAG 2.2 SC 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) Error Identification (Level A) and [WCAG 2.2 SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) Use of Color (Level A)

## Alerts in forms

Repeat the problems below the page heading using an alert component. Errors are grouped into alerts by disposition (error, warning, info) and are not mixed. Each alert holds an ordered list of items. See [Alerts](alerts.md) for full documentation. Below is an example of using an alert specifically for validation.

```html
<div class="ds-alert ds-alert--error" tabindex="-1">
  <svg class="ds-alert-icon" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">
    <path d="M12 16h.01"/>
    <path d="M12 8v4"/>
    <path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"/>
  </svg>
  <div class="ds-alert-content">
    <p class="ds-alert-title">2 blocking errors</p>
    <p>Blocking errors must be corrected before you can continue. Select an item to jump to that field.</p>
    <ol>
      <li><a href="#m1">Abstract — do not begin with the word “Abstract”</a></li>
      <li><a href="#m1">Abstract — remove the HTML markup <code><br></code></a></li>
    </ol>
  </div>
</div>
```

- `.ds-alert--error, .ds-alert--warning, .ds-alert` — One alert per severity, never a mixed one: red has to mean “you cannot proceed”, and a non-blocking item inside a red alert destroys that. Two problems of two severities means two alerts, in severity order. A warning summary is the same construction in `.ds-alert--warning`, and an automatic change is a bare `.ds-alert`, which is the info state. No role: focus moves to the summary, and that is what makes a screen reader read it. See [Alerts](alerts.md) for the four severities and their markup.
- `tabindex="-1"` — On the summary, so a script can move focus to it when a submit fails, whether a script showed the summary or the server sent the page back with it. A `<div>` cannot take focus without it, and the `-1` keeps it out of the tab order.
- `.ds-alert-title` — Includes the count. The body under it says what that severity means for the reader: whether they may continue.
- `<ol>` — One row per problem, each an `<a>` linking to its field. Rows repeat the field name even when several name the same field: without it the reader cannot tell whether three problems mean one field to visit or three. Derive every count and every row from the field results; a summary written by hand can disagree with the fields it describes, and eventually will. A row for a group of options links to the group's first option, so focus lands inside the group.

**Validation message language and tone**

arXiv's general style rules all apply: no contractions, no jargon, keep it brief. See [STYLE.md](../doc.html?src=docs/STYLE.md) for full guidelines. In addition, these rules are specific to validation messages and will help users take action quickly.

- **One instruction per sentence.** Each bullet should point out one thing and be tied to one action.
- **Never blame the reader.** "Upload processing failed" is neutral, while "You uploaded an invalid file type" is blaming.
- **Use an issue count as the title.** "2 blocking errors" gives the user a lot of important information about scope and severity upfront.
- **Write actionable messages.** Help the user take the next step by describing the problem as an action to take, rather than a passive error report. See the examples below.

| Too passive | More actionable |
|---|---|
| Invalid email. | Enter an email address, like name@university.edu. |
| This field is required. | Give a reason before saving. |
| Password does not meet requirements. | Use at least 12 characters. |
| Check this field. | You may continue, but your submission may be delayed. |
| Title was invalid. | Extra spaces were removed. Please confirm it reads correctly. |

These guidelines are specific to the severity level of each validation message:

- **Error messages:** Tell the user how to fix the problem without over-describing technical details. "Remove the HTML markup" is actionable and explanatory, but describing the invalid markup would be too much detail.
- **Warning messages:** The user is not blocked, but tell them what happens if they choose to continue. “Your submission may be held for moderator review” gives important context and can nudge behavior, while “check this field for accuracy” is a lost opportunity.
- **Info messages:** Useful when the system has autocorrected content from the user. "Extra spaces were removed. Please confirm it reads correctly" tells the user what changed, does not imply something is wrong, and includes a clear ask.

## Switch

A boolean that applies the moment it is flipped. If the change needs a Save step then use a checkbox, not a switch.

```html
<label class="ds-switch">
  <input type="checkbox" role="switch" checked>
  <span class="ds-switch-track"><span class="ds-switch-thumb"></span></span>
  <span class="ds-switch-label">Email digest</span>
</label>
```

- `.ds-switch` — The `<label>` that wraps the whole control. The visible text goes inside it, because that is what names the switch; a switch with only a heading beside it has no accessible name.
- `role="switch"` — On the checkbox input. With it a screen reader says “on” and “off”; without it, “checkbox, checked”. The input stays a real checkbox, so the keyboard behavior, the state and the form value are native and it works with no JavaScript.
- `.ds-switch-track, .ds-switch-thumb` — The drawn background and the thumb that moves across it. Both required, nested as shown, directly after the input. Only the background fill changes with the state: the Border color when off, the accent when on (Open Blue public, Access Lime inside `.ds-internal`). The Strong Border edge and the Repository Brown thumb stay the same in both states and both themes.
- `.ds-switch-label` — The visible text. Its color follows the state; nothing else about it changes.
- `[disabled]` — On the input. The background and the label gray out together.

> Meets accessibility guideline [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A)

## Segmented control

An exclusive choice rendered as adjacent buttons, for a decision where every option should stay visible. Two to four options; past that it is a `<select>` or a radio group, because a row of six buttons stops being scannable and starts being a wall.

```html
<fieldset class="ds-seg">
  <legend class="is-sr-only">Positive example</legend>
  <label class="ds-seg-btn ds-seg-btn--positive"><input type="radio" name="decision" value="author" checked>Author</label>
  <label class="ds-seg-btn"><input type="radio" name="decision" value="proxy">Proxy</label>
  <label class="ds-seg-btn ds-seg-btn--negative"><input type="radio" name="decision" value="no">No</label>
</fieldset>
```

- `.ds-seg` — A `<fieldset>` holding two to four `.ds-seg-btn`.
- `<legend>` — Required. It is the group's accessible name: without it a screen reader announces three buttons and never says what they decide. Hide it with `.is-sr-only` when the surrounding text already says it; hide it, do not omit it.
- `.ds-seg-btn` — One option: a `<label>` holding a native `<input type="radio">`, all with one `name`. A radio group, drawn as joined buttons: the browser keeps one option selected, the arrow keys move between them, and it works without JavaScript. The form it belongs to saves the choice; where the choice acts at once, a script listens for the change.
- `.ds-seg-btn--positive, .ds-seg-btn--negative` — Accept and reject; a bare `.ds-seg-btn` is informational. They take the success, info and error tokens and mean the same thing those mean everywhere else; they are not free colors to pick from, and they flip for dark mode with the rest of the status palette.
- `[checked]` — On the selected option's radio. The stylesheet draws the selected option from it, so no class and no script are needed, and a screen reader says which one is selected. Undecided is no radio checked.

> Nothing is selected until something is selected: the undecided example is the resting state of a decision nobody has made yet, and it is a real state, not a bug to hide by pre-selecting the middle option.

## Reorderable list

A short list whose items and order the reader sets, such as the files to compile, in order. Each row has its control, then Move up, Move down and Remove. A button under the list adds a row.

```html
<fieldset class="ds-field" aria-describedby="files-hint">
  <legend class="ds-label">Top-level TeX files</legend>
  <p class="ds-hint" id="files-hint">The files are compiled in the order listed.</p>
  <ol class="ds-reorder-list" id="files" role="list">
    <template>
      <li>
        <label class="is-sr-only" for="file-new">Top-level file <span data-position></span></label>
        <select class="ds-input" id="file-new" name="top-level">
          <option value="">Choose a file</option>
          <option>main.tex</option>
          <option>appendix.tex</option>
        </select>
        <!-- the same three buttons as a row below, with nothing in data-item -->
      </li>
    </template>
    <li>
      <label class="is-sr-only" for="file-1">Top-level file <span data-position>1</span></label>
      <select class="ds-input" id="file-1" name="top-level">
        <option selected>main.tex</option>
        <option>appendix.tex</option>
      </select>
      <button class="ds-btn ds-btn-text ds-btn-icon" type="submit" name="move-up" value="1" data-move="up" aria-disabled="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
        <span class="is-sr-only">Move <span data-item>main.tex</span> up</span>
      </button>
      <button class="ds-btn ds-btn-text ds-btn-icon" type="submit" name="move-down" value="1" data-move="down">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
        <span class="is-sr-only">Move <span data-item>main.tex</span> down</span>
      </button>
      <button class="ds-btn ds-btn-text ds-btn-icon" type="submit" name="remove" value="1" data-remove>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        <span class="is-sr-only">Remove <span data-item>main.tex</span> from the list</span>
      </button>
    </li>
    <!-- one <li> for each item -->
  </ol>
  <button class="ds-btn ds-btn-compact" type="submit" name="add" value="1" data-add aria-controls="files">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
    Add a file
  </button>
</fieldset>

<script src="reorder-list.js" defer></script>

<!-- a form that has to work without JavaScript, or whose Add button has no template:
     a copy of its main action, first in the form -->
<form class="ds-form" action="…" method="post">
  <button class="is-sr-only" type="submit" name="action" value="continue" tabindex="-1" aria-hidden="true">Continue</button>
  …
</form>
```

- `.ds-reorder-list` — An `<ol>`, because the order means something. One `<li>` for each item: the control, then the three buttons. Rows are 8px apart, and the button that adds a row is 8px under the list. Where the list is under 320px wide, the buttons sit under their control, at the end. Add `reorder-list.js` once per page: it moves, removes and adds rows, keeps the labels and button names true, and moves focus and announces each change.
- `role="list"` — On the `<ol>`. The list has no numbers on screen, and Safari stops announcing a list without markers as a list unless the role is stated.
- `<fieldset>, <legend>` — Around the list and its button. The legend is the question the list answers, and the group's name. The hint goes after the legend and is named in the fieldset's `aria-describedby`.
- `[data-position]` — An empty `<span>` where the row's number goes, so each control has a label of its own: Top-level file 1, Top-level file 2. The script fills it in and keeps it right as rows move.
- `data-move="up", data-move="down", [data-remove]` — The three buttons, as text-only icon buttons. Each has an `.is-sr-only` name that says which item it acts on. Remove is an x, as on a tag: it takes the item off the list and deletes nothing.
- `[data-item]` — A `<span>` inside a button's name where the item goes. The script fills it with what the row's control holds, and changes it when the reader chooses something else. While the control is empty, it holds the control's label.
- `aria-disabled="true"` — On a button that cannot act: Move up on the first row, Move down on the last, and Remove while one row is left. The button stays in place, so the buttons in every row line up and focus is not lost when a row reaches the top. The script sets it; write it in the HTML too, so that it is right before the script runs.
- `type="submit"` — On every button, with a `name` and a `value`. Without JavaScript each button submits the form, and the server returns the page with the change made. With it, the script makes each one `type="button"` and makes the change in the page.
- `<button class="is-sr-only" type="submit">` — A copy of the form's main action, first in the form. Enter in a text field presses the first submit button in the form. With the script that is the form's own action, because the list's buttons are no longer submit buttons. Two kinds of form need the copy: one that has to work without JavaScript, where the first submit button is the first row's Move up, and one whose Add button has no template and so still submits. The copy is hidden from view with `.is-sr-only`, out of the tab order with `tabindex="-1"`, and hidden from a screen reader with `aria-hidden="true"`. The button a reader sees stays where it is.
- `<template>` — The row a new item starts from, as the first child of the list. The script copies it and gives each `id` in the copy a number of its own. Without a template, the Add button submits the form.
- `[data-add], aria-controls` — On the button that adds a row, naming the list's `id`. It is a compact button with a plus icon and a label that says what is added. Focus moves to the new row's control.

> Buttons and not dragging, so the order can be set with a keyboard or with one finger. Meets accessibility guideline [WCAG 2.2 SC 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) Dragging Movements (Level AA)

## Tooltip

A short explanation attached to a control, on hover and on focus. The lighter half of the popover family: no title, no close button, and never content that exists nowhere else.

```html
<div class="ds-field">
  <div class="ds-label-row">
    <label class="ds-label" for="f-doi">DOI</label>
    <span class="ds-tooltip-host">
      <button type="button" class="ds-btn ds-btn-text ds-btn-icon" aria-describedby="tip-doi">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/>
          <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/>
          <path d="M12 17h.01"/>
        </svg>
        <span class="is-sr-only">What is a DOI?</span>
      </button>
      <span class="ds-tooltip" id="tip-doi" role="tooltip">
        <span class="ds-tooltip-body">If the paper has been published, the publisher's DOI. Leave it empty otherwise; arXiv mints its own.</span>
      </span>
    </span>
  </div>
  <input class="ds-input" id="f-doi" type="text" placeholder="10.1000/example">
</div>
```

- `.ds-tooltip-host` — Wraps the trigger and the bubble, and positions the bubble. It sits beside the `<label>`, never inside it: a label forwards clicks to the control it names, so a button nested in one is a button whose clicks land somewhere else.
- `.ds-label-row` — Puts a label and its tooltip trigger on one line, in place of the label's own spacing. The icon trigger inside it is compact and still clears the 24px target.
- `aria-describedby="tip-doi"` — On the trigger, naming the tooltip's `id`. The tooltip describes the control and is never its accessible name: a name that only appears on hover is a name most people never get, so an icon trigger has an `.is-sr-only` label of its own, as above.
- `.ds-tooltip` — The bubble, with `role="tooltip"` and the `id`. It opens downward and toward the inline end, on hover and on focus, with no JavaScript. Escape must close it without moving focus, which CSS cannot do: a listener sets `hidden` on it, and clears it when the pointer or focus arrives again. `tooltip.js` does this, once per page. Without JavaScript, the tooltip still closes when the pointer or focus moves away, and Escape does not close it.
- `.ds-tooltip-body` — The text. Short, and never content that exists nowhere else.

```html
<div class="ds-btn-group ds-btn-group--end">
  <button type="button" class="ds-btn ds-btn-text">Cancel</button>
  <span class="ds-tooltip-host">
    <button type="button" class="ds-btn ds-btn-primary" aria-disabled="true" aria-describedby="tip-continue">Continue</button>
    <span class="ds-tooltip ds-tooltip--end" id="tip-continue" role="tooltip">
      <span class="ds-tooltip-body">Correct the 2 blocking errors to continue.</span>
    </span>
  </span>
</div>
```

- `aria-disabled="true"` — On an unavailable action that explains itself. The reason goes in a tooltip by default, because it takes no room and does not move the layout. Use `aria-disabled`, not `disabled`: a disabled button cannot take focus, so a keyboard user would never reach the reason. The script must ignore clicks while it is set.
- `.ds-tooltip--end` — For a host that always sits at the trailing edge of its container, like the Continue button above: the bubble opens back toward the start. Anywhere else, including a tag in a row that wraps, `tooltip.js` slides the bubble back onto the screen when it would cross an edge. Both directions use logical properties, so both are correct in a right-to-left script.

```html
<div class="ds-btn-group ds-btn-group--end">
  <button type="button" class="ds-btn ds-btn-text">Cancel</button>
  <button type="button" class="ds-btn ds-btn-primary" aria-disabled="true" aria-describedby="continue-why">Continue</button>
</div>
<p class="ds-hint" id="continue-why">Correct the 2 blocking errors to continue.</p>
```

- `.ds-hint` — Where there is room, the reason sits under the actions as help text instead of in a tooltip. Give it an `id` and name it in the button's `aria-describedby`. It lines up with the end of the row, under the primary action.

> Not for anything required: if the reader must have it to fill the field in, it is help text under the control, not a tooltip.

## Field width  (Modifiers)

Default field widths are set to follow the expected amount of content and are an important clue for users as to what is expected in any given field. Widths will generally not need any manual adjustment but two overrides exist just in case: `.ds-field--short` and `.ds-field--full`.

```html
<form class="ds-form">
  <div class="ds-field ds-field--short">
    <label class="ds-label" for="w-year">Year</label>
    <input class="ds-input" id="w-year" type="text" inputmode="numeric" value="2026">
  </div>
  <div class="ds-field">
    <label class="ds-label" for="w-date">Date</label>
    <input class="ds-input" id="w-date" type="date" value="2026-09-23">
  </div>
  <div class="ds-field ds-field--full">
    <label class="ds-label" for="w-title">Title</label>
    <input class="ds-input" id="w-title" type="text" value="Heavy-tailed gradients in deep networks: a study of convergence under stochastic optimisation">
  </div>
</form>
```

- `.ds-field--short` — Caps the field at 11rem, for a code, an identifier or a year.
- `.ds-field--full` — Releases the cap, for something that genuinely wants the whole measure.

## Rules

### Disposition tiers

What each tier means for the person filling the form in.

| Disposition | Can they continue? | What it means |
|---|---|---|
| **Error** | No | Blocking. The value is not acceptable and must be corrected. |
| **Warning** | Yes | Accepted, but the value may be suspect or cause issues later on. |
| **Info** | Yes | When used in validation it means arXiv changed the value automatically (for example, normalizing whitespace). Nothing is wrong; the author is being informed. |

### Layout

- **Labels go above the control.** A label-left, field-right layout gives a ragged edge and reads badly on a phone.
- **Group related content with spacing**, not by adding more bordered divs. If spacing is insufficient then the form might be calling for subsections or to be broken up into different pages.
- **The action row is right-aligned**, with the primary action button (Save, Continue, etc.) the last one on the right. On long forms, consider repeating it at the top so the user does not need to scroll as much.
- **Disabled, not missing.** An action that is unavailable renders disabled, with the reason in a tooltip, or as help text under the actions where there is room (see [Tooltip](#tooltip)). The reader can see it exists and is not left wondering what is happening.

### Accessibility essentials

- **Every control has a label.** Put a real `<label for>` on every control, pointing at the control's `id`. Hide it with `.is-sr-only` when there is no room for it; do not leave it out.
- **Mark the optional fields, not the required ones.** Put `(optional)` inside the visible label of an optional field. Put `required` and `aria-required="true"` on every required control: required fields have no visual marker, so this pair is the only signal a screen reader gets. A required group of radio buttons takes `role="radiogroup"` and `aria-required="true"` on its `<fieldset>` instead, and nothing on the options. Never put either word in `aria-label` or `title`.
- **Connect every hint and message to its control.** Give each `.ds-hint` and each message an `id`, and list them in the control's `aria-describedby`. Without that a screen reader announces the field and nothing else. A message is in the page, and named there, only while it applies; a hidden message that is still named is read out on a valid field.
- **Use `aria-invalid` for errors only.** Set `aria-invalid="true"` on a control in the error tier and remove it when the error clears. A warning is not invalid, and an info message is not a problem at all.
- **Say the tier in words.** Color and a border are never the only signal (WCAG 1.4.1). The message says what is wrong or what changed, or includes a visually hidden “Error:” or “Warning:” prefix.
- **Validate on submit, then move focus.** Do not tell someone they are wrong while they are still typing. Once a field is invalid, re-check it on every `input` event so the error clears the moment it is fixed. When submission fails, move focus to the summary, so a screen reader reads the count and the list before anything else, or to the first invalid field when the form has no summary, such as a compact form.
- **Name the failure in the page title, and give the summary no role.** When the server sends the page back with errors, the page's `<title>` starts with “Error:”, the first thing a screen reader announces on the new page. Focus already makes the summary heard, and a role on an alert that is in the page as it loads is not reliably announced (see [Alerts](alerts.md)).
- **Prefer `aria-disabled` to `disabled` for a control that could explain itself.** `disabled` leaves the tab order entirely, so a user who cannot proceed finds nothing there and no reason why. The two must look identical.
- **A list the reader reorders keeps focus and says what happened.** After Move up or Move down, focus stays on the button that was pressed, and a status message gives the item's new position. After Remove, focus moves to Remove on the row that took its place. Each button's name says which item it acts on. `reorder-list.js` does all of this; a page that makes the change on the server puts focus back the same way when it returns.
