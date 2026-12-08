/* Secondary navigation that folds to fit, and steps that turn into a pager — navigation.html, "Two levels of navigation" and "Steps".
 *
 * A row with a section menu (.ds-subnav-section) and its views as tabs keeps all of them
 * on one line while they fit, as header.js does for the header. Three layouts, tried in
 * order: the tabs beside the section menu; the views folded into a View menu beside it;
 * the section menu on a row of its own, with the View menu below. The script builds the
 * View menu from the row's own links, so the page writes them once. Without it the tabs
 * wrap, and every view is still a link.
 *
 * It also closes an open menu on Escape (focus returns to its summary) and on a click
 * outside it. The menus are <details>, so they open and close with no script.
 *
 * Steps (navigation.html, "Steps"): a steps bar keeps every step on one row while they fit.
 * When they do not, it sets .is-steps-compact on the bar, which hides the list and shows a
 * pager built from it (pager.html): the position ("Step 8 of 9") on the left, Previous and
 * Next on the right. It goes compact by fit, as the View menu folds, not at a screen width.
 * Without the script the steps wrap onto more lines.
 *
 * Previous and Next follow the list: each is a link only when the step it leads to is a link
 * there, so a reader can go back to a complete step and never ahead to one not available yet.
 * Otherwise it is a disabled button, in its place, as at the ends of any pager.
 */
(function () {
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/></svg>';

  function setUp(row) {
    var section = row.querySelector(':scope > .ds-subnav-section');
    var views = Array.prototype.slice.call(row.querySelectorAll(':scope > a'));
    if (!section || !views.length || row.querySelector(':scope > .ds-subnav-views')) return;
    var current = row.querySelector(':scope > a[aria-current="page"]') || views[0];

    var menu = document.createElement('details');
    menu.className = 'ds-subnav-views';
    var summary = document.createElement('summary');
    summary.innerHTML = ICON + 'View: <b></b>';
    summary.querySelector('b').textContent = current.textContent;
    var list = document.createElement('div');
    list.className = 'ds-menu';
    views.forEach(function (a) {
      var link = a.cloneNode(true);
      list.appendChild(link);
    });
    menu.append(summary, list);
    row.append(menu);

    function top(el) { return el.getBoundingClientRect().top; }
    function fit() {
      row.classList.remove('is-views-folded', 'is-menu-row');
      if (top(views[views.length - 1]) - top(section) < 12) return;
      row.classList.add('is-views-folded');
      if (top(menu) - top(section) < 12) return;
      row.classList.add('is-menu-row');
    }
    new ResizeObserver(fit).observe(row);

    var menus = [section, menu];
    document.addEventListener('click', function (e) {
      menus.forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      menus.forEach(function (d) {
        if (!d.open) return;
        var inside = d.contains(document.activeElement);
        d.open = false;
        if (inside) d.querySelector('summary').focus();
      });
    });
  }

  var ARROWS = {
    previous: 'm15 18-6-6 6-6',
    next: 'm9 18 6-6-6-6'
  };

  function arrow(way) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', ARROWS[way]);
    svg.append(path);
    return svg;
  }

  function span(className, text) {
    var el = document.createElement('span');
    el.className = className;
    el.textContent = text;
    return el;
  }

  // Previous or Next: a link to the step's own address, or a disabled button when it has none.
  function end(way, li) {
    var link = li && li.querySelector(':scope > a');
    var el = document.createElement(link ? 'a' : 'button');
    el.className = 'ds-btn ds-btn-text';
    if (link) el.href = link.getAttribute('href');
    else { el.type = 'button'; el.disabled = true; }
    var parts = [span('ds-pagination-label', way === 'previous' ? 'Previous' : 'Next')];
    var name = li && li.querySelector('.ds-step-label');
    if (name) parts.push(span('is-sr-only', ': ' + name.textContent));   // where it goes, for screen readers
    if (way === 'previous') el.append(arrow(way), ' ', ...parts);
    else el.append(...parts, ' ', arrow(way));
    return el;
  }

  function setUpSteps(bar) {
    var list = bar.querySelector(':scope > ol');
    var current = list && list.querySelector('[aria-current="step"]');
    if (!current || bar.querySelector(':scope > .ds-pagination')) return;
    var items = Array.prototype.slice.call(list.children);
    var at = items.indexOf(current.closest('li'));

    var position = span('ds-pagination-position', ' of ' + items.length);
    var here = document.createElement('b');   // "Step 8" in the text color, "of 9" muted
    here.textContent = 'Step ' + (at + 1);
    position.prepend(here);

    var pager = document.createElement('div');
    pager.className = 'ds-pagination';
    pager.append(
      position,
      end('previous', items[at - 1]),
      end('next', items[at + 1])
    );
    bar.append(pager);

    function top(el) { return el.getBoundingClientRect().top; }
    function fit() {
      bar.classList.remove('is-steps-compact');
      if (top(items[items.length - 1]) - top(items[0]) >= 12) bar.classList.add('is-steps-compact');
    }
    new ResizeObserver(fit).observe(bar);
    if (document.fonts) document.fonts.ready.then(fit);   // the names' width changes when the font arrives
  }

  function start() {
    document.querySelectorAll('.ds-subnav').forEach(setUp);
    document.querySelectorAll('.ds-subnav--steps').forEach(setUpSteps);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
