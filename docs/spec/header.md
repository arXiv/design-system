---
page: header.html
title: "Site header"
summary: "The arXiv public-page header sets the tone for the entire platform: simple, straightforward, and utilitarian. It consists of a dark band with logo on the left, and navigation, search, and account links on the right. An optional, dismissible announcement band can be displayed above the header. Absolute consistency across all pages is critical. The header is in transition. Pages on arxiv.org use the [transitional header](#transitional-header) from `templates/` now, and will move to the [aspirational header](#aspirational-header) after the migration. Internal pages have their own header and variations, see [Internal header](#internal-headers) for an example. The bars under the header, such as secondary navigation and steps, are on [Navigation](navigation.md)."
stylesheet: design-system.css
components:
  - id: transitional-header
    title: "Transitional header (currently in production)"
    summary: "The header in production now. A page includes it from `templates/` rather than copying its markup; the [templates README](../doc.html?src=templates/README.md) says how to install it and what each variable does. The examples are a copy of the template’s markup taken on 21 October 2026; when they differ from the template, the template is right. In production, the navigation folds behind the menu button when the window is narrower than 600px, as the phone example shows."
    classes:
      - name: "signed_in"
        does: "Per session: one \"Account\" link (auth_url + account_path, where the reader logs out) instead of \"Log in\"."
      - name: "header_page_actions"
        does: "Per page, this page's actions (its links and buttons) in the bar's tools region (.ds-site-header-tools, after the navigation): host markup, each <a> or <button> a direct child. '' (the default) leaves the region out. Never site navigation, which stays as DESIGN-POLICIES sets it."
  - id: aspirational-header
    title: "Aspirational header (post-migration)"
    summary: "The header arxiv.org will move to. It differs from the transitional header in three ways: the bar has a theme control after the navigation; Log in and Account sit outside the navigation, in the account area; and signed in, the bar shows a greeting and an Account menu that holds Log out."
  - id: the-header-unit
    title: "The header unit"
    summary: "Every header has the same regions, in this order: Logo, Search, Nav, Tools, and Account. Tools currently holds only the theme control but is a flexible region for future use."
    classes:
      - name: ".ds-skip-link"
        does: "The skip link. The first focusable element on the page, visible only on keyboard focus. Its `href` is the id of the main content."
      - name: ".ds-site-header"
        does: "The bar. With no modifier it is the arxiv.org header."
      - name: ".ds-site-header-logo"
        does: "The brand slot, image or wordmark. Takes `margin-right: auto`. On arxiv.org it is the logo image, never the word typed out; its alt text says “archive”."
      - name: ".ds-site-header-search-link"
        does: "arxiv.org’s Search: a link to the search page before the navigation and outside it, so it stays in the bar when the navigation folds. With `id=\"ds-search-toggle\"` and `aria-controls=\"ds-search-overlay\"`, the header’s script opens the search overlay from it; without JavaScript it goes to the search page."
      - name: ".ds-site-header-nav"
        does: "The site’s sections, in a `<nav>` with an `aria-label`."
      - name: ".ds-nav-icon"
        does: "An icon beside a link label, sized by the stylesheet and quieter than the text. `aria-hidden=\"true\"`; the label gives the name."
      - name: ".ds-site-header-divider"
        does: "A vertical hairline between groups of links or between regions, on the bar’s own divider token. Takes `aria-hidden=\"true\"`. Hidden while the navigation is folded away."
      - name: ".ds-site-header-tools"
        does: "After the navigation: the theme control."
      - name: ".ds-theme-toggle"
        does: "The theme control, with its live region `#ds-theme-status`. See [The theme control](dark-mode.md#the-theme-control)."
      - name: ".ds-site-header-account"
        does: "The last region: Log in, or the greeting and the Account menu. It sits outside the `<nav>`, because an account menu is not a site section."
      - name: ".ds-site-header-login"
        does: "The only item in the bar with heavier text: Log in, or the Account menu’s `<summary>`."
      - name: ".ds-site-header-dropdown"
        does: "A menu group in the bar, built on `<details>`. See [Header dropdown menus](#header-dropdown-menus)."
      - name: ".ds-search-overlay"
        does: "The search overlay, after the header, with `id=\"ds-search-overlay\"` and its field `id=\"ds-search-input\"`. The header’s script opens it from the Search link or Ctrl/Cmd+K, and closes it on Escape, a click outside the panel, or focus leaving it."
      - name: ".ds-search-overlay-panel"
        does: "The overlay’s panel, hanging from the bottom of the bar at every width. Opening it closes the menu. Its field and hint are the ordinary `.ds-input` and `.ds-hint`."
      - name: "templates/assets/chrome/header.js"
        does: "The header’s script, which opens the search overlay. Load it once per page; without it the Search link goes to the search page and the overlay never opens. From `docs/` it is `../templates/assets/chrome/header.js`; on arxiv.org it is `chrome/header.js` on the static asset route, as the [transitional header’s](#transitional-header) code shows."
      - name: "header.js"
        does: "`docs/header.js`, which folds the bar when it does not fit on one row. See [On small screens](#on-small-screens)."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) Non-text Content (Level A)"
  - id: signed-in
    title: "Signed in"
    summary: "Signed in, the account area shows a greeting with the reader’s given name and an **Account** menu that holds Log out. A long name is cut to 14 characters."
    classes:
      - name: ".ds-site-header-greeting"
        does: "The given name only, capped at 14 characters with an ellipsis, as the Long name example shows; the host passes the given name and nothing else. It is not a link: the Account menu beside it is what the reader acts on. On a narrow bar it is the first thing to go."
      - name: "<form method=\"post\">"
        does: "Log out is a button in a form that posts, never a link, because a browser can follow a link by itself, and logging out changes the reader’s state."
  - id: on-small-screens
    title: "On small screens"
    summary: "When the header does not fit on one row, it folds. The greeting goes first. Then the navigation, tools and account area fold into one menu, leaving the logo, Search and the menu button. Internal headers keep their search fields in the bar while they fit, then open them from a Search button. A [centered tool or filter](#a-centred-tool-or-filter) folds last. The transitional header folds when the window is narrower than 600px."
    classes:
      - name: "header.js"
        does: "These docs’ fold-by-fit script, `docs/header.js`, once per page. It finds every `.ds-site-header` and keeps each one on a single row, with no breakpoint to choose. Without JavaScript the bar wraps onto more rows instead, so nothing is hidden. The templates load their own script, so a page that uses them adds none. A page with the aspirational header loads this script and the one that opens the search overlay, as [The header unit](#the-header-unit) shows."
      - name: ".ds-site-header-nav-toggle, .ds-site-header-search-toggle, .ds-site-header-tools-toggle"
        does: "The menu button, the Search button for search fields, and the Tools button on a bar without an account area. The script adds each one, so they are not in the markup. Each has `aria-expanded` and `aria-controls`, and Escape closes the open region and returns focus to its button."
      - name: ".is-collapsible, .is-single-menu, .is-greeting-hidden, .is-nav-collapsed, .is-search-collapsed, .is-tools-collapsed, .is-menu-open, .is-search-open, .is-overfull, .is-open, .is-measuring"
        does: "State classes the script sets on the bar and on an open region. They are never written by hand. `.is-single-menu` marks a bar with an account area, whose menu holds the navigation, the tools and the account area. `.is-overfull` lets the bar wrap when even the folded bar is too wide for its space."
    notes:
      - "The script answers to the width of the bar, not of the window, so the phone example folds inside a narrower box on a wide screen. Open the menu to see the folded rows."
  - id: header-dropdown-menus
    title: "Header dropdown menus"
    summary: "A property whose sections need grouping adds `.ds-site-header-dropdown`, built on `<details>` so it opens and closes with no JavaScript. A page may add close-on-outside-click and Esc as enhancement. The Account menu is the same component. One menu is open at a time. A dropdown matches the row it opens from: its background is the row’s background, and it attaches to the row’s bottom edge, with no gap."
    classes:
      - name: ".ds-site-header-dropdown"
        does: "A `<details>` group in the bar. Optional. The summary sits in the bar and takes the surface tokens, so it is correct on either variant."
      - name: "name=\"…\""
        does: "The same name on every dropdown in one header, the Account menu included, so one menu is open at a time: opening another closes it, with no JavaScript. Each header on a page takes its own name."
      - name: ".ds-site-header-menu"
        does: "The menu, on the bar’s own background: dark under the dark bar, light under the light one. It hangs from the bar’s bottom edge, which `header.js` measures, and is anchored to its trigger’s right edge, so the last menu in the bar stays on screen. Its rows are 32px with a mouse and 44px on a touch screen, with a hairline between them."
      - name: ".ds-panel-label"
        does: "A group heading inside a menu."
      - name: "aria-current=\"page\""
        does: "On the menu link for the page the reader is on. The menu shows it in bold, and a screen reader announces it."
    notes:
      - "Meets accessibility guideline [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A)"
  - id: with-the-announcement-band
    title: "With the announcement band"
    group: "Modifiers"
    summary: "When arXiv has something to say to everyone, an announcement band shows above the bar, and the two scroll away together. See [Announcement band](messages.md#announcement-band)."
    classes:
      - name: "#ds-announcement"
        does: "The mount, which the header template writes before the bar. While an announcement is active, `banner.js` draws the band into it; the host writes only the skip link and the include. The band’s parts are on [Special messages](messages.md#announcement-band)."
  - id: the-light-variant
    title: "The light variant"
    group: "Modifiers"
    summary: "For pages about arXiv from outside it, such as this documentation. `.ds-site-header--light` re-points the seven surface tokens and nothing else. Every page that is part of arXiv, public or internal, uses the standard bar."
    classes:
      - name: ".ds-site-header--light"
        does: "The bar is white with Library Grey links, Repository Brown emphasis, a bottom edge in the Border color, and the standard focus ring."
      - name: ".ds-site-header-logo"
        does: "On a property that is not arxiv.org, the slot may hold that property’s own wordmark as text; it takes the bar’s emphasis color."
    notes:
      - "The bar at the top of this page is the light variant, with dropdown groups."
  - id: internal-headers
    title: "Internal header"
    group: "Modifiers"
    summary: "Each internal tool chooses the search fields, navigation and wordmark its users need; the regions, their order and the rules stay the same. Internal headers use a compact account area, one icon button that opens the account menu, not the greeting and Account menu of the public header. Every internal tool uses an internal logo, not the public one, so the reader can tell they are in an internal tool. The internal stylesheet may re-point the bar’s color tokens and nothing else."
    classes:
      - name: ".ds-site-header-logo img"
        does: "The tool’s own wordmark image, from `assets/images/logos/`. Its alt text names the tool in spoken form, such as “archive Admin Console”."
      - name: ".ds-site-header-search"
        does: "A `<form role=\"search\">` holding one `.ds-input` and its label, before the navigation, where public pages have the Search link. Two kinds of search are two of these. They stay in the bar while they fit, after the navigation and the account area have folded into the menu; on a phone they open from a Search button."
      - name: ".ds-site-header-account--compact"
        does: "The account area as one icon button, for internal tools, where everyone is signed in and the account is rarely what they came for. The button’s name, “Account, signed in as Shamsi”, is `.is-sr-only` text; the menu’s first line shows the name, so a person on a shared computer can check whose account they are in. On a phone it folds into the menu, where the name shows beside the icon."
  - id: a-centred-tool-or-filter
    title: "A centered tool or filter"
    group: "Modifiers"
    summary: "The aspirational header has an optional centered space, `.ds-site-header-center`, for one tool or filter that changes every page under the header, such as the subject every report in a dashboard is about. This space is reserved for tools that change or impact the entire site (or the portion of the site that uses that particular header). It comes straight after the logo and is centered in the room between the logo and the regions on the right. It folds last. As the viewport width decreases, the label is hidden first, then the value, leaving just an icon button on the narrowest of screens. Its full name stays for screen readers at every step."
    classes:
      - name: ".ds-site-header-center"
        does: "The centered space, straight after the logo. It holds one button. A filter is a [Filters button](filters.md#multiple-choice-filters) with `.on-dark`, and its panel hangs from the bar's bottom edge in the bar's own dark background, with dark-mode fields."
      - name: ".ds-site-header-center-label"
        does: "The button's word, such as “Subject”. The first thing to fold."
      - name: ".ds-filter-value"
        does: "What is chosen, after the word. It folds next, leaving the icon. The page heading names the choice too, so the reader can still see it: see [Organize complex page content](organize-content.md#the-main-content-comes-first)."
      - name: ".is-center-compact, .is-center-folded"
        does: "State classes `header.js` sets on the bar as it folds the label, then the value. They are never written by hand."
  - id: sticky-header
    title: "Sticky header"
    group: "Modifiers"
    summary: "Internal tools only. Adding `.ds-site-header--sticky` keeps the bar at the top of the viewport while the page scrolls, and the stylesheet sets `scroll-padding-top` on the page so a link to a section does not land under the bar. A page that uses it keeps no other sticky bar. It is not applied to the examples on this page, which already keeps the TOC bar in view."
rules:
  - "A page includes the header from `templates/` and writes the skip link before it, pointing at its own main content. The skip link is hidden until it has keyboard focus, so it serves sighted keyboard users as well as screen-reader users; a paper has a second one, before its sidebar (see [Papers](papers.md#full-papers)). The [templates README](../doc.html?src=templates/README.md) says how to install the header, which variables a host sets, and how the stylesheet, scripts and logo are published and cached. [Banner announcements](../doc.html?src=templates/BANNER_ANNOUNCEMENTS.md) says how to put up an announcement."
  - "**Regions, in one order.** Logo, search (the Search link on public pages, search fields on internal tools), navigation, tools (optional), account. In the transitional header, Log in or Account is the last link in the navigation, and page actions come after it."
  - "**Navigation sits on the right.** The space after the logo stays empty, apart from the centered space below."
  - "**An optional centered space** holds one tool or filter that changes every page under the header, whether a whole site or a whole tool. Use it sparingly. It is for the aspirational header; see [A centered tool or filter](#a-centred-tool-or-filter) and [Where controls go](organize-content.md#where-controls-go)."
  - "**The centered space folds last.** Its label goes, then its value, leaving the icon that opens it. It holds one tool or filter, never links."
  - "**No more than four links in arxiv.org’s navigation.** The logo and Log in do not count (DESIGN-POLICIES). A host does not change the template’s navigation."
  - "**Tools holds the theme control.** The transitional header also puts a page’s actions there; in the aspirational header they move to the TOC bar. A control that acts on the whole page goes on its own line above the page heading ([Where controls go](organize-content.md#where-controls-go)); a refresh button follows the time the data was last updated."
  - "**Public search opens on request; internal search stays in view.** On arxiv.org, Search is a link before the navigation. Internal tools keep their search fields in the bar while they fit."
  - "**Log out.** Today a signed-in reader logs out on the account page. In the aspirational header, Log out is in the Account menu, one menu away on every page."
  - "**The greeting is the first name.** The aspirational public header shows the given name only, capped at 14 characters. Internal headers use the compact account area, with the name in its menu."
  - "**Sticky on internal tools only.** arxiv.org’s public header scrolls away (DESIGN-POLICIES)."
  - "**No breadcrumbs.** arXiv’s sitemap is wide and shallow, so the header navigation and the [secondary navigation](navigation.md#secondary-navigation) show the reader’s place."
  - "**Type sizes are rem**, so a reader’s browser font size applies. In print the header keeps only its logo, 28px tall."
  - "**The skip link comes first.** `.ds-skip-link` is the first focusable element on the page, visible only on keyboard focus, and it goes to the main content. It is for a reader who moves through the page with the Tab key, and who would otherwise pass every link in the header on every page. Most of these readers can see the screen, so the link has to show when it has focus; a screen reader user more often moves by headings and landmarks."
  - "**A second skip link goes where the block it passes begins.** A page with a block of controls part way down, as a paper has its sidebar, may put a second `.ds-skip-link` just before it ([Papers](papers.md#full-papers)). It shows where it stands, so write it inside the text it follows, in a paragraph or a column, never as a child of the page container."
  - "**Name the navigation.** The bar’s links sit in a `<nav>` with an `aria-label`, such as “Main navigation”, so a screen reader user can tell it from the other landmarks on the page."
  - "**The wordmark is an image with alt text.** Logo alt text and aria-labels say “archive” — the spoken form of “arXiv” (screen readers otherwise produce “ar-zhiv” or Roman-numeral gibberish). Running text keeps “arXiv” as written; the spoken form is only for logo alt text and labels. The feasibility of expanding corrected screen-reader pronunciation may be explored in the future."
  - "**The account area is not navigation.** In the aspirational header it sits outside the `<nav>`, so a screen reader user who lists landmarks finds only site sections there."
  - "**Name every search field.** A search field in the bar is a `<form role=\"search\">` with a `<label>`, hidden with `.is-sr-only` if needed, that says what it searches. The placeholder is not the name: it disappears as soon as someone types."
  - "**Mark the current page in the markup.** Put `aria-current=\"page\"` on the current link in the secondary navigation and in header menus."
---

# Site header

The arXiv public-page header sets the tone for the entire platform: simple, straightforward, and utilitarian. It consists of a dark band with logo on the left, and navigation, search, and account links on the right. An optional, dismissible announcement band can be displayed above the header. Absolute consistency across all pages is critical. The header is in transition. Pages on arxiv.org use the [transitional header](#transitional-header) from `templates/` now, and will move to the [aspirational header](#aspirational-header) after the migration. Internal pages have their own header and variations, see [Internal header](#internal-headers) for an example. The bars under the header, such as secondary navigation and steps, are on [Navigation](navigation.md).

Load `design-system.css`; internal tools also load `internal-tools.css` and put
`class="ds-internal"` on `<html>`. Every class below is in tier 1 unless it says otherwise.

## Transitional header (currently in production)

The header in production now. A page includes it from `templates/` rather than copying its markup; the [templates README](../doc.html?src=templates/README.md) says how to install it and what each variable does. The examples are a copy of the template’s markup taken on 21 October 2026; when they differ from the template, the template is right. In production, the navigation folds behind the menu button when the window is narrower than 600px, as the phone example shows.

```html
<div id="ds-announcement"></div>
<script src="https://static.arxiv.org/static/design-system/latest/chrome/banner.js" defer></script>
<script src="https://static.arxiv.org/static/design-system/latest/chrome/header.js" defer></script>
<header class="ds-site-header ">
  <a aria-hidden="true" tabindex="-1" href="https://arxiv.org/IgnoreMe" class="is-sr-only"></a>
  <a href="https://arxiv.org/" class="ds-site-header-logo" aria-label="archive home">
    <img src="https://static.arxiv.org/static/design-system/latest/logos/arxiv-logo.svg" alt="archive">
  </a>
  <a id="ds-search-toggle" class="ds-site-header-search-link" href="https://arxiv.org/search" aria-controls="ds-search-overlay" aria-expanded="false">
    <svg class="ds-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
    <span>Search</span>
  </a>
  <button type="button" id="ds-nav-toggle" class="ds-site-header-nav-toggle"
    aria-label="Open menu" aria-controls="ds-site-header-nav" aria-expanded="false">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>
  </button>
  <nav class="ds-site-header-nav" id="ds-site-header-nav" aria-label="Main navigation">
    <a href="https://arxiv.org/submit">Submit</a>
    <a href="https://info.arxiv.org/about/donate.html">Donate</a>
    <span class="ds-site-header-divider" aria-hidden="true"></span>
    <a href="https://arxiv.org/login" class="ds-site-header-login">Log in</a>
  </nav>
</header>
<div class="ds-search-overlay" id="ds-search-overlay" hidden>
  <div class="ds-search-overlay-panel" role="search">
    <form method="GET" action="https://arxiv.org/search">
      <label for="ds-search-input" class="is-sr-only">Search arXiv</label>
      <input type="text" name="query" id="ds-search-input" class="ds-input" autocomplete="off"
        placeholder="Search papers by title, author, abstract, or ID...">
      <input type="hidden" name="searchtype" value="all">
      <input type="hidden" name="source" value="header">
    </form>
    <p class="ds-hint">
      Press Enter to search &middot; <a href="https://arxiv.org/search/advanced">Advanced search</a>
    </p>
  </div>
</div>
```

- `signed_in` — Per session: one "Account" link (auth_url + account_path, where the reader logs out) instead of "Log in".
- `header_page_actions` — Per page, this page's actions (its links and buttons) in the bar's tools region (.ds-site-header-tools, after the navigation): host markup, each <a> or <button> a direct child. '' (the default) leaves the region out. Never site navigation, which stays as DESIGN-POLICIES sets it.

## Aspirational header (post-migration)

The header arxiv.org will move to. It differs from the transitional header in three ways: the bar has a theme control after the navigation; Log in and Account sit outside the navigation, in the account area; and signed in, the bar shows a greeting and an Account menu that holds Log out.

## The header unit

Every header has the same regions, in this order: Logo, Search, Nav, Tools, and Account. Tools currently holds only the theme control but is a flexible region for future use.

```html
<!-- First focusable element on the page -->
<a class="ds-skip-link" href="#main">Skip to main content</a>

<header class="ds-site-header">
  <a href="https://arxiv.org/" class="ds-site-header-logo" aria-label="archive home">
    <img src="assets/images/logos/logo_arxiv-primary.svg" alt="archive">
  </a>
  <a id="ds-search-toggle" class="ds-site-header-search-link" href="https://arxiv.org/search" aria-controls="ds-search-overlay" aria-expanded="false">
    <svg class="ds-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
    <span>Search</span>
  </a>
  <nav class="ds-site-header-nav" id="ds-site-header-nav" aria-label="Main navigation">
    <a href="https://arxiv.org/submit">Submit</a>
    <a href="https://info.arxiv.org/about/donate.html">Donate</a>
  </nav>
  <div class="ds-site-header-tools">
    <button type="button" class="ds-theme-toggle"></button>
    <span id="ds-theme-status" class="is-sr-only" role="status"></span>
  </div>
  <span class="ds-site-header-divider" aria-hidden="true"></span>
  <div class="ds-site-header-account">
    <a href="https://arxiv.org/login" class="ds-site-header-login">Log in</a>
  </div>
</header>
<div class="ds-search-overlay" id="ds-search-overlay" hidden>
  <div class="ds-search-overlay-panel" role="search">
    <form method="GET" action="https://arxiv.org/search">
      <label for="ds-search-input" class="is-sr-only">Search arXiv</label>
      <input type="text" name="query" id="ds-search-input" class="ds-input" autocomplete="off"
        placeholder="Search papers by title, author, abstract, or ID...">
      <input type="hidden" name="searchtype" value="all">
      <input type="hidden" name="source" value="header">
    </form>
    <p class="ds-hint">
      Press Enter to search &middot; <a href="https://arxiv.org/search/advanced">Advanced search</a>
    </p>
  </div>
</div>

<!-- Once per page, at the foot. Paths are relative to docs/. -->
<script src="../templates/assets/chrome/header.js" defer></script>
<script src="header.js" defer></script>
```

- `.ds-skip-link` — The skip link. The first focusable element on the page, visible only on keyboard focus. Its `href` is the id of the main content.
- `.ds-site-header` — The bar. With no modifier it is the arxiv.org header.
- `.ds-site-header-logo` — The brand slot, image or wordmark. Takes `margin-right: auto`. On arxiv.org it is the logo image, never the word typed out; its alt text says “archive”.
- `.ds-site-header-search-link` — arxiv.org’s Search: a link to the search page before the navigation and outside it, so it stays in the bar when the navigation folds. With `id="ds-search-toggle"` and `aria-controls="ds-search-overlay"`, the header’s script opens the search overlay from it; without JavaScript it goes to the search page.
- `.ds-site-header-nav` — The site’s sections, in a `<nav>` with an `aria-label`.
- `.ds-nav-icon` — An icon beside a link label, sized by the stylesheet and quieter than the text. `aria-hidden="true"`; the label gives the name.
- `.ds-site-header-divider` — A vertical hairline between groups of links or between regions, on the bar’s own divider token. Takes `aria-hidden="true"`. Hidden while the navigation is folded away.
- `.ds-site-header-tools` — After the navigation: the theme control.
- `.ds-theme-toggle` — The theme control, with its live region `#ds-theme-status`. See [The theme control](dark-mode.md#the-theme-control).
- `.ds-site-header-account` — The last region: Log in, or the greeting and the Account menu. It sits outside the `<nav>`, because an account menu is not a site section.
- `.ds-site-header-login` — The only item in the bar with heavier text: Log in, or the Account menu’s `<summary>`.
- `.ds-site-header-dropdown` — A menu group in the bar, built on `<details>`. See [Header dropdown menus](#header-dropdown-menus).
- `.ds-search-overlay` — The search overlay, after the header, with `id="ds-search-overlay"` and its field `id="ds-search-input"`. The header’s script opens it from the Search link or Ctrl/Cmd+K, and closes it on Escape, a click outside the panel, or focus leaving it.
- `.ds-search-overlay-panel` — The overlay’s panel, hanging from the bottom of the bar at every width. Opening it closes the menu. Its field and hint are the ordinary `.ds-input` and `.ds-hint`.
- `templates/assets/chrome/header.js` — The header’s script, which opens the search overlay. Load it once per page; without it the Search link goes to the search page and the overlay never opens. From `docs/` it is `../templates/assets/chrome/header.js`; on arxiv.org it is `chrome/header.js` on the static asset route, as the [transitional header’s](#transitional-header) code shows.
- `header.js` — `docs/header.js`, which folds the bar when it does not fit on one row. See [On small screens](#on-small-screens).

> Meets accessibility guideline [WCAG 2.2 SC 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) Non-text Content (Level A)

## Signed in

Signed in, the account area shows a greeting with the reader’s given name and an **Account** menu that holds Log out. A long name is cut to 14 characters.

```html
<span class="ds-site-header-divider" aria-hidden="true"></span>
<div class="ds-site-header-account">
  <span class="ds-site-header-greeting">Welcome <b>Ada</b></span>
  <details name="site-menus" class="ds-site-header-dropdown">
    <summary class="ds-site-header-login">Account</summary>
    <div class="ds-site-header-menu">
      <a href="/account">Your account</a>
      <form method="post" action="/logout">
        <button type="submit">Log out</button>
      </form>
    </div>
  </details>
</div>
```

- `.ds-site-header-greeting` — The given name only, capped at 14 characters with an ellipsis, as the Long name example shows; the host passes the given name and nothing else. It is not a link: the Account menu beside it is what the reader acts on. On a narrow bar it is the first thing to go.
- `<form method="post">` — Log out is a button in a form that posts, never a link, because a browser can follow a link by itself, and logging out changes the reader’s state.

## On small screens

When the header does not fit on one row, it folds. The greeting goes first. Then the navigation, tools and account area fold into one menu, leaving the logo, Search and the menu button. Internal headers keep their search fields in the bar while they fit, then open them from a Search button. A [centered tool or filter](#a-centred-tool-or-filter) folds last. The transitional header folds when the window is narrower than 600px.

```html
<!-- Once per page, after the header. Nothing else changes. -->
<script src="header.js" defer></script>
```

- `header.js` — These docs’ fold-by-fit script, `docs/header.js`, once per page. It finds every `.ds-site-header` and keeps each one on a single row, with no breakpoint to choose. Without JavaScript the bar wraps onto more rows instead, so nothing is hidden. The templates load their own script, so a page that uses them adds none. A page with the aspirational header loads this script and the one that opens the search overlay, as [The header unit](#the-header-unit) shows.
- `.ds-site-header-nav-toggle, .ds-site-header-search-toggle, .ds-site-header-tools-toggle` — The menu button, the Search button for search fields, and the Tools button on a bar without an account area. The script adds each one, so they are not in the markup. Each has `aria-expanded` and `aria-controls`, and Escape closes the open region and returns focus to its button.
- `.is-collapsible, .is-single-menu, .is-greeting-hidden, .is-nav-collapsed, .is-search-collapsed, .is-tools-collapsed, .is-menu-open, .is-search-open, .is-overfull, .is-open, .is-measuring` — State classes the script sets on the bar and on an open region. They are never written by hand. `.is-single-menu` marks a bar with an account area, whose menu holds the navigation, the tools and the account area. `.is-overfull` lets the bar wrap when even the folded bar is too wide for its space.

> The script answers to the width of the bar, not of the window, so the phone example folds inside a narrower box on a wide screen. Open the menu to see the folded rows.

## Header dropdown menus

A property whose sections need grouping adds `.ds-site-header-dropdown`, built on `<details>` so it opens and closes with no JavaScript. A page may add close-on-outside-click and Esc as enhancement. The Account menu is the same component. One menu is open at a time. A dropdown matches the row it opens from: its background is the row’s background, and it attaches to the row’s bottom edge, with no gap.

```html
<header class="ds-site-header ds-site-header--light">
  <a href="/" class="ds-site-header-logo">arXiv Design System</a>
  <nav class="ds-site-header-nav" aria-label="Design system">
    <details name="site-menus" class="ds-site-header-dropdown">
      <summary>Components</summary>
      <div class="ds-site-header-menu">
        <span class="ds-panel-label">Foundations</span>
        <a href="colors.html">Colors</a>
        <span class="ds-panel-label">Components</span>
        <a href="header.html" aria-current="page">Site header</a>
        <!-- … -->
      </div>
    </details>
    <details name="site-menus" class="ds-site-header-dropdown">
      <summary>Docs</summary>
      <div class="ds-site-header-menu">
        <a href="using.html">Using the system</a>
        <!-- … -->
      </div>
    </details>
  </nav>
</header>
```

- `.ds-site-header-dropdown` — A `<details>` group in the bar. Optional. The summary sits in the bar and takes the surface tokens, so it is correct on either variant.
- `name="…"` — The same name on every dropdown in one header, the Account menu included, so one menu is open at a time: opening another closes it, with no JavaScript. Each header on a page takes its own name.
- `.ds-site-header-menu` — The menu, on the bar’s own background: dark under the dark bar, light under the light one. It hangs from the bar’s bottom edge, which `header.js` measures, and is anchored to its trigger’s right edge, so the last menu in the bar stays on screen. Its rows are 32px with a mouse and 44px on a touch screen, with a hairline between them.
- `.ds-panel-label` — A group heading inside a menu.
- `aria-current="page"` — On the menu link for the page the reader is on. The menu shows it in bold, and a screen reader announces it.

> Meets accessibility guideline [WCAG 2.2 SC 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) Name, Role, Value (Level A)

## With the announcement band  (Modifiers)

When arXiv has something to say to everyone, an announcement band shows above the bar, and the two scroll away together. See [Announcement band](messages.md#announcement-band).

```html
<a class="ds-skip-link" href="#main">Skip to main content</a>
<div id="ds-announcement"></div>
<header class="ds-site-header">…</header>
```

- `#ds-announcement` — The mount, which the header template writes before the bar. While an announcement is active, `banner.js` draws the band into it; the host writes only the skip link and the include. The band’s parts are on [Special messages](messages.md#announcement-band).

## The light variant  (Modifiers)

For pages about arXiv from outside it, such as this documentation. `.ds-site-header--light` re-points the seven surface tokens and nothing else. Every page that is part of arXiv, public or internal, uses the standard bar.

```html
<header class="ds-site-header ds-site-header--light">
  <a href="/" class="ds-site-header-logo">arXiv Design System</a>
  <nav class="ds-site-header-nav" aria-label="Site navigation">
    <a href="/patterns">Patterns</a>
    <a href="/mockups">Mockups</a>
    <a href="/docs">Docs</a>
  </nav>
</header>
```

- `.ds-site-header--light` — The bar is white with Library Grey links, Repository Brown emphasis, a bottom edge in the Border color, and the standard focus ring.
- `.ds-site-header-logo` — On a property that is not arxiv.org, the slot may hold that property’s own wordmark as text; it takes the bar’s emphasis color.

> The bar at the top of this page is the light variant, with dropdown groups.

## Internal header  (Modifiers)

Each internal tool chooses the search fields, navigation and wordmark its users need; the regions, their order and the rules stay the same. Internal headers use a compact account area, one icon button that opens the account menu, not the greeting and Account menu of the public header. Every internal tool uses an internal logo, not the public one, so the reader can tell they are in an internal tool. The internal stylesheet may re-point the bar’s color tokens and nothing else.

```html
<div class="ds-internal">
<header class="ds-site-header">
  <a href="/" class="ds-site-header-logo">
    <img src="logo_arxiv-admin-light.svg" alt="archive Admin Console">
  </a>
  <form class="ds-site-header-search" role="search" action="/users">
    <label class="is-sr-only" for="search-users">Search users</label>
    <input class="ds-input" type="search" id="search-users" name="q" placeholder="Search users">
  </form>
  <form class="ds-site-header-search" role="search" action="/documents">
    <label class="is-sr-only" for="search-docs">Search submissions and documents</label>
    <input class="ds-input" type="search" id="search-docs" name="q" placeholder="Search submissions">
  </form>
  <nav class="ds-site-header-nav" aria-label="Admin Console">
    <a href="/resources">Resources</a>
    <a href="/submission">Submission</a>
    <a href="/support">User Support</a>
    <a href="/students">Students</a>
  </nav>
  <div class="ds-site-header-tools">
    <button type="button" class="ds-theme-toggle"></button>
  </div>
  <span class="ds-site-header-divider" aria-hidden="true"></span>
  <div class="ds-site-header-account ds-site-header-account--compact">
    <details name="site-menus" class="ds-site-header-dropdown">
      <summary class="ds-site-header-login">
        <svg …>…</svg>   <!-- Lucide circle-user -->
        <span class="is-sr-only">Account, signed in as Shamsi</span>
      </summary>
      <div class="ds-site-header-menu">
        <p>Signed in as <b>Shamsi</b></p>
        <a href="/account">Your account</a>
        <form method="post" action="/logout">
          <button type="submit">Log out</button>
        </form>
      </div>
    </details>
  </div>
</header>
</div>
```

- `.ds-site-header-logo img` — The tool’s own wordmark image, from `assets/images/logos/`. Its alt text names the tool in spoken form, such as “archive Admin Console”.
- `.ds-site-header-search` — A `<form role="search">` holding one `.ds-input` and its label, before the navigation, where public pages have the Search link. Two kinds of search are two of these. They stay in the bar while they fit, after the navigation and the account area have folded into the menu; on a phone they open from a Search button.
- `.ds-site-header-account--compact` — The account area as one icon button, for internal tools, where everyone is signed in and the account is rarely what they came for. The button’s name, “Account, signed in as Shamsi”, is `.is-sr-only` text; the menu’s first line shows the name, so a person on a shared computer can check whose account they are in. On a phone it folds into the menu, where the name shows beside the icon.

## A centered tool or filter  (Modifiers)

The aspirational header has an optional centered space, `.ds-site-header-center`, for one tool or filter that changes every page under the header, such as the subject every report in a dashboard is about. This space is reserved for tools that change or impact the entire site (or the portion of the site that uses that particular header). It comes straight after the logo and is centered in the room between the logo and the regions on the right. It folds last. As the viewport width decreases, the label is hidden first, then the value, leaving just an icon button on the narrowest of screens. Its full name stays for screen readers at every step.

```html
<header class="ds-site-header">
  <a href="/" class="ds-site-header-logo">…</a>
  <div class="ds-site-header-center">
    <button type="button" class="ds-btn ds-btn-compact on-dark ds-filter-button" popovertarget="subject-panel" aria-expanded="false">
      <svg …the list-filter icon… aria-hidden="true">…</svg>
      <span class="ds-site-header-center-label">Subject</span>
      <span class="ds-filter-value">cs</span>
    </button>
  </div>
  <nav class="ds-site-header-nav" aria-label="Dashboard">…</nav>
  …
</header>
<div class="ds-filter-panel" id="subject-panel" popover role="dialog" aria-label="Subject">
  <form class="ds-form--compact" method="get" action="…">…</form>
</div>
<script src="header.js" defer></script>
<script src="filter-panel.js" defer></script>
```

- `.ds-site-header-center` — The centered space, straight after the logo. It holds one button. A filter is a [Filters button](filters.md#multiple-choice-filters) with `.on-dark`, and its panel hangs from the bar's bottom edge in the bar's own dark background, with dark-mode fields.
- `.ds-site-header-center-label` — The button's word, such as “Subject”. The first thing to fold.
- `.ds-filter-value` — What is chosen, after the word. It folds next, leaving the icon. The page heading names the choice too, so the reader can still see it: see [Organize complex page content](organize-content.md#the-main-content-comes-first).
- `.is-center-compact, .is-center-folded` — State classes `header.js` sets on the bar as it folds the label, then the value. They are never written by hand.

## Sticky header  (Modifiers)

Internal tools only. Adding `.ds-site-header--sticky` keeps the bar at the top of the viewport while the page scrolls, and the stylesheet sets `scroll-padding-top` on the page so a link to a section does not land under the bar. A page that uses it keeps no other sticky bar. It is not applied to the examples on this page, which already keeps the TOC bar in view.

## Rules

### Hosting the header

A page includes the header from `templates/` and writes the skip link before it, pointing at its own main content. The skip link is hidden until it has keyboard focus, so it serves sighted keyboard users as well as screen-reader users; a paper has a second one, before its sidebar (see [Papers](papers.md#full-papers)). The [templates README](../doc.html?src=templates/README.md) says how to install the header, which variables a host sets, and how the stylesheet, scripts and logo are published and cached. [Banner announcements](../doc.html?src=templates/BANNER_ANNOUNCEMENTS.md) says how to put up an announcement.

### Design rules

- **Regions, in one order.** Logo, search (the Search link on public pages, search fields on internal tools), navigation, tools (optional), account. In the transitional header, Log in or Account is the last link in the navigation, and page actions come after it.
- **Navigation sits on the right.** The space after the logo stays empty, apart from the centered space below.
- **An optional centered space** holds one tool or filter that changes every page under the header, whether a whole site or a whole tool. Use it sparingly. It is for the aspirational header; see [A centered tool or filter](#a-centred-tool-or-filter) and [Where controls go](organize-content.md#where-controls-go).
- **The centered space folds last.** Its label goes, then its value, leaving the icon that opens it. It holds one tool or filter, never links.
- **No more than four links in arxiv.org’s navigation.** The logo and Log in do not count (DESIGN-POLICIES). A host does not change the template’s navigation.
- **Tools holds the theme control.** The transitional header also puts a page’s actions there; in the aspirational header they move to the TOC bar. A control that acts on the whole page goes on its own line above the page heading ([Where controls go](organize-content.md#where-controls-go)); a refresh button follows the time the data was last updated.
- **Public search opens on request; internal search stays in view.** On arxiv.org, Search is a link before the navigation. Internal tools keep their search fields in the bar while they fit.
- **Log out.** Today a signed-in reader logs out on the account page. In the aspirational header, Log out is in the Account menu, one menu away on every page.
- **The greeting is the first name.** The aspirational public header shows the given name only, capped at 14 characters. Internal headers use the compact account area, with the name in its menu.
- **Sticky on internal tools only.** arxiv.org’s public header scrolls away (DESIGN-POLICIES).
- **No breadcrumbs.** arXiv’s sitemap is wide and shallow, so the header navigation and the [secondary navigation](navigation.md#secondary-navigation) show the reader’s place.
- **Type sizes are rem**, so a reader’s browser font size applies. In print the header keeps only its logo, 28px tall.

### Accessibility essentials

- **The skip link comes first.** `.ds-skip-link` is the first focusable element on the page, visible only on keyboard focus, and it goes to the main content. It is for a reader who moves through the page with the Tab key, and who would otherwise pass every link in the header on every page. Most of these readers can see the screen, so the link has to show when it has focus; a screen reader user more often moves by headings and landmarks.
- **A second skip link goes where the block it passes begins.** A page with a block of controls part way down, as a paper has its sidebar, may put a second `.ds-skip-link` just before it ([Papers](papers.md#full-papers)). It shows where it stands, so write it inside the text it follows, in a paragraph or a column, never as a child of the page container.
- **Name the navigation.** The bar’s links sit in a `<nav>` with an `aria-label`, such as “Main navigation”, so a screen reader user can tell it from the other landmarks on the page.
- **The wordmark is an image with alt text.** Logo alt text and aria-labels say “archive” — the spoken form of “arXiv” (screen readers otherwise produce “ar-zhiv” or Roman-numeral gibberish). Running text keeps “arXiv” as written; the spoken form is only for logo alt text and labels. The feasibility of expanding corrected screen-reader pronunciation may be explored in the future.
- **The account area is not navigation.** In the aspirational header it sits outside the `<nav>`, so a screen reader user who lists landmarks finds only site sections there.
- **Name every search field.** A search field in the bar is a `<form role="search">` with a `<label>`, hidden with `.is-sr-only` if needed, that says what it searches. The placeholder is not the name: it disappears as soon as someone types.
- **Mark the current page in the markup.** Put `aria-current="page"` on the current link in the secondary navigation and in header menus.

## Spec

### Surface tokens

How the bar is colored, and how a variant changes it.

`.ds-site-header` declares seven `--ds-hdr-*` tokens on itself: background, text, emphasis text, hover, focus ring, bottom border and divider. Every rule in the bar reads one of them, so a variant is a re-pointing of tokens and never a property override: `.ds-site-header--light` sets all seven and nothing else. A property with its own colors does the same.

The focus ring is the one to notice: the standard Link Blue ring is invisible against Repository Brown, so the dark surface needs its own. Because it is a token rather than a rule, a property that switches surface gets the correct ring without knowing that it needed to.
