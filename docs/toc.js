/* The TOC bar's behavior, added to a control that already works.
 *
 *   <script src="toc.js" defer></script>
 *
 * .ds-toc is a <details>, so it opens and closes with JavaScript off. Write its
 * list into the HTML, so it works with JavaScript off too (these docs write
 * theirs with verification/gen-anchors.py). As a fallback, this fills an empty
 * list from every h2 and h3 with an id inside <main>, or inside the element
 * named by data-toc-scope on .ds-toc. A written list is left alone.
 * This also adds what markup cannot: it closes on Escape, on a click outside,
 * and when a link is followed; it names the section the reader is in on the
 * control itself; and on a bar with .ds-toc-bar it marks the bar .is-stuck
 * once it has reached the top of the viewport.
 * Closing is for every .ds-toc on the page. The rest is for the first one: a
 * page has one table of contents.
 */
(function () {
  // The words of a heading or link as shown: MathML's TeX annotation is never
  // displayed, so it is left out, as is the Permalink control.
  function plain(el) {
    var c = el.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll('annotation, annotation-xml, .ds-permalink'), function (n) { n.remove(); });
    // A section number is its own span: keep a space after it, "1 Introduction", not "1Introduction".
    Array.prototype.forEach.call(c.querySelectorAll('.ds-toc-num'), function (n) { n.append(' '); });
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  var toc = document.querySelector('.ds-toc');
  if (!toc) return;

  var list = toc.querySelector('.ds-toc-menu ol');
  if (list && !list.children.length) {
    var scope = document.querySelector(toc.getAttribute('data-toc-scope') || 'main') || document.body;
    Array.prototype.forEach.call(scope.querySelectorAll('h2[id], h3[id]'), function (h) {
      if (toc.contains(h) || h.closest('pre')) return;
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = plain(h);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  var trigger = toc.querySelector('.ds-toc-trigger');
  var text = toc.querySelector('.ds-toc-text');
  var links = Array.prototype.slice.call(toc.querySelectorAll('.ds-toc-menu a'));
  var bar = toc.closest('.ds-toc-bar');
  var PREFIX = text ? (text.querySelector('.ds-toc-prefix') || text).textContent.replace(/\s*·\s*$/, '') : 'Contents';

  // Closing, for every control on the page: a second one, such as an example
  // in these docs, closes the same way as the page's own.
  var all = Array.prototype.slice.call(document.querySelectorAll('.ds-toc'));
  function close(t, refocus) {
    if (!t.open) return;
    t.open = false;
    if (refocus) t.querySelector('.ds-toc-trigger').focus();
  }
  document.addEventListener('click', function (e) {
    all.forEach(function (t) { if (!t.contains(e.target)) close(t, false); });
  });
  document.addEventListener('keydown', function (e) {
    // Focus goes back to the control only if it was inside the list we are
    // closing; otherwise Escape anywhere on the page would steal it.
    if (e.key === 'Escape') all.forEach(function (t) { close(t, t.contains(document.activeElement)); });
  });
  all.forEach(function (t) {
    Array.prototype.forEach.call(t.querySelectorAll('.ds-toc-menu a'), function (a) {
      a.addEventListener('click', function () { close(t, false); });
    });
  });

  // The sections are whatever the list links to, in the order it lists them.
  var targets = links.map(function (a) {
    var el = document.getElementById((a.getAttribute('href') || '').slice(1));
    return el ? { el: el, link: a } : null;
  }).filter(Boolean);

  function label(name) {
    if (!text) return;
    text.textContent = '';
    var prefix = document.createElement('span');
    prefix.className = 'ds-toc-prefix';
    prefix.textContent = name ? PREFIX + ' ·' : PREFIX;
    text.appendChild(prefix);
    if (name) text.appendChild(document.createTextNode(' ' + (name.length > 64 ? name.slice(0, 61) + '…' : name)));
  }

  // Stuck or not is read from a 1px sentinel pinned to the bar's top edge,
  // outside the viewport exactly when the bar is held at the top. It is
  // independent of the bar's height, so the bar tightening when it sticks
  // cannot unstick it: measuring the bar itself did, and the bar flickered.
  // The stylesheet moves the sentinel higher while the bar is stuck, so
  // sticking and unsticking happen 8px apart and a nudge of a pixel or two
  // from scroll anchoring cannot toggle it back and forth.
  // How much the bar loses when it tightens, handed to the stylesheet so the
  // stuck bar can give it back as margin and the flow beneath does not move.
  function shrink() {
    if (!bar) return;
    // Measured with every transition off, or the tight height is read mid-animation.
    var parts = [bar, trigger].concat(Array.prototype.slice.call(trigger.querySelectorAll('*')));
    var saved = parts.map(function (el) { return el.style.transition; });
    parts.forEach(function (el) { el.style.transition = 'none'; });
    var stuck = bar.classList.contains('is-stuck');
    bar.classList.remove('is-stuck');
    var rest = bar.offsetHeight;
    bar.classList.add('is-stuck');
    bar.style.setProperty('--ds-toc-shrink', '0px');
    var tight = bar.offsetHeight;
    bar.classList.toggle('is-stuck', stuck);
    bar.style.setProperty('--ds-toc-shrink', (rest - tight) + 'px');
    void bar.offsetHeight;
    parts.forEach(function (el, i) { el.style.transition = saved[i]; });
  }
  shrink();
  window.addEventListener('resize', shrink);
  // The webfont changes the trigger's height, so measure again once it is in.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(shrink);

  if (bar && 'IntersectionObserver' in window) {
    var sentinel = document.createElement('span');
    sentinel.className = 'ds-toc-sentinel';
    bar.insertBefore(sentinel, bar.firstChild);
    new IntersectionObserver(function (entries) {
      bar.classList.toggle('is-stuck', !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0);
    }, { threshold: 0 }).observe(sentinel);
  }

  function sync() {
    var line = window.pageYOffset + 120, current = null;
    targets.forEach(function (t) {
      if (t.el.getBoundingClientRect().top + window.pageYOffset <= line) current = t;
    });
    links.forEach(function (a) {
      a.classList.remove('is-current');
      a.removeAttribute('aria-current');
    });
    if (current) {
      current.link.classList.add('is-current');
      current.link.setAttribute('aria-current', 'location');
    }
    label(current ? plain(current.link) : '');
  }

  window.addEventListener('resize', sync);
  window.addEventListener('scroll', sync, { passive: true });
  sync();
})();
