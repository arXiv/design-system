/* Reorderable list: a short list whose items and order the reader sets — forms.html.
 *
 *   <script src="reorder-list.js" defer></script>
 *
 * Include it once per page. It works on every .ds-reorder-list, so a page
 * writes no script of its own.
 *
 * Each row is an <li> with its control, then three buttons:
 *
 *   data-move="up"     Move up
 *   data-move="down"   Move down
 *   data-remove        Remove
 *
 * A button after the list adds a row. It has data-add, and aria-controls with
 * the list's id. The new row is a copy of the <template> that is the list's
 * first child.
 *
 * Write every button as type="submit" with a name and a value. Without
 * JavaScript each one submits the form, and the server returns the page with
 * the change made. With it, this makes each one type="button" and makes the
 * change in the page, and the form sends the rows in their order when it is
 * submitted. They stop being submit buttons because Enter in a text field
 * presses the first submit button in the form, and that has to stay the
 * form's own action, not the first row's Move up.
 *
 * The words stay in the HTML. After every change this fills two kinds of
 * placeholder in each row, so the labels and the button names stay true:
 *
 *   data-position   the row's place in the list: 1, 2, 3
 *   data-item       what the row's control holds now, such as the file chosen
 *                   in a select; the control's label while it is empty
 *
 * It also sets aria-disabled="true" on a button that cannot act: Move up on
 * the first row, Move down on the last, and Remove while one row is left. The
 * button stays in place and keeps focus, and its press does nothing.
 *
 * Focus and announcements:
 *   Move     focus stays on the button pressed; a status message gives the
 *            item's new position
 *   Remove   focus moves to Remove on the row that took its place; a status
 *            message says what was removed and how many are left
 *   Add      focus moves to the new row's control, which names itself
 *
 * The status message goes in a visually hidden role="status" element that this
 * adds after each list.
 */
(function () {
  function rows(list) {
    return Array.prototype.filter.call(list.children, function (el) { return el.tagName === 'LI'; });
  }
  function control(li) { return li.querySelector('select, input, textarea'); }
  // What the row holds: the control's value as shown, or its label while it is
  // empty. A row with no control is named by the text already in data-item.
  function itemName(li) {
    var c = control(li);
    if (!c) return ((li.querySelector('[data-item]') || li).textContent || '').trim();
    var shown = c.tagName === 'SELECT' && c.selectedOptions[0] ? c.selectedOptions[0].textContent : c.value;
    if (c.value && shown.trim()) return shown.trim();
    return c.labels && c.labels[0] ? c.labels[0].textContent.trim() : '';
  }
  // The buttons act in the page now, so they are no longer submit buttons.
  function actInPage(root) {
    root.querySelectorAll('[data-move], [data-remove]').forEach(function (btn) { btn.type = 'button'; });
  }
  function setUnavailable(btn, off) {
    if (!btn) return;
    if (off) btn.setAttribute('aria-disabled', 'true'); else btn.removeAttribute('aria-disabled');
  }
  function sync(list) {
    var all = rows(list);
    all.forEach(function (li, i) {
      li.querySelectorAll('[data-position]').forEach(function (el) { el.textContent = i + 1; });
      if (control(li)) {
        var name = itemName(li);
        li.querySelectorAll('[data-item]').forEach(function (el) { el.textContent = name; });
      }
      setUnavailable(li.querySelector('[data-move="up"]'), i === 0);
      setUnavailable(li.querySelector('[data-move="down"]'), i === all.length - 1);
      setUnavailable(li.querySelector('[data-remove]'), all.length === 1);
    });
  }
  function statusOf(list) {
    if (!list._dsStatus) {
      var p = document.createElement('p');
      p.className = 'is-sr-only';
      p.setAttribute('role', 'status');
      list.after(p);
      list._dsStatus = p;
    }
    return list._dsStatus;
  }
  // A copy of the template's row. Each id in it gets a number of its own, and
  // the attributes in the row that name that id follow it.
  function newRow(list, template) {
    var li = template.content.firstElementChild.cloneNode(true);
    actInPage(li);
    list._dsCount = (list._dsCount || rows(list).length) + 1;
    li.querySelectorAll('[id]').forEach(function (el) {
      var old = el.id, id = old + '-' + list._dsCount;
      while (document.getElementById(id)) id = old + '-' + (++list._dsCount);
      el.id = id;
      ['for', 'aria-describedby', 'aria-labelledby'].forEach(function (attr) {
        li.querySelectorAll('[' + attr + '~="' + old + '"]').forEach(function (ref) {
          ref.setAttribute(attr, ref.getAttribute(attr).split(/\s+/).map(function (t) { return t === old ? id : t; }).join(' '));
        });
      });
    });
    return li;
  }

  document.querySelectorAll('.ds-reorder-list').forEach(function (list) {
    statusOf(list);   // in the page before it is needed, so its first message is announced
    actInPage(list);
    sync(list);
  });
  // An Add button with a template to copy acts in the page too. Without a
  // template it stays a submit button, and the server adds the row.
  document.querySelectorAll('[data-add][aria-controls]').forEach(function (btn) {
    var list = document.getElementById(btn.getAttribute('aria-controls'));
    if (list && list.classList.contains('ds-reorder-list') && list.querySelector(':scope > template')) btn.type = 'button';
  });

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-move], [data-remove], [data-add]');
    if (!btn) return;
    var adds = btn.hasAttribute('data-add');
    var list = adds ? document.getElementById(btn.getAttribute('aria-controls')) : btn.closest('.ds-reorder-list');
    if (!list || !list.classList.contains('ds-reorder-list')) return;
    var template = adds && list.querySelector(':scope > template');
    if (adds && !template) return;   // no template: the button submits, and the server adds the row
    e.preventDefault();
    if (btn.getAttribute('aria-disabled') === 'true') return;

    if (adds) {
      var added = newRow(list, template);
      list.append(added);
      sync(list);
      statusOf(list).textContent = '';   // the last message is no longer true
      (control(added) || added.querySelector('button')).focus();
      return;
    }

    var li = btn.closest('li'), name = itemName(li), total;
    if (btn.hasAttribute('data-remove')) {
      var next = li.nextElementSibling || li.previousElementSibling;
      li.remove();
      sync(list);
      total = rows(list).length;
      var target = next && next.querySelector('[data-remove]');
      if (target) target.focus();
      statusOf(list).textContent = name + ' removed. ' + total + ' left in the list.';
      return;
    }

    var up = btn.getAttribute('data-move') === 'up';
    var other = up ? li.previousElementSibling : li.nextElementSibling;
    if (!other || other.tagName !== 'LI') return;
    list.insertBefore(up ? li : other, up ? other : li);
    sync(list);
    btn.focus();
    var all = rows(list);
    statusOf(list).textContent = name + ' moved to position ' + (all.indexOf(li) + 1) + ' of ' + all.length + '.';
  });

  // A new choice in a row's control is the row's new name.
  document.addEventListener('change', function (e) {
    var list = e.target.closest && e.target.closest('.ds-reorder-list');
    if (list) sync(list);
  });
})();
