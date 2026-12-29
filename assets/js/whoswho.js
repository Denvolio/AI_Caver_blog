/* Who's Who in AI: format filters, local search and sorting for one person's source library.
   Works on server-rendered HTML; without JS every entry is visible in editorial order.
   No network requests, no new URLs. */
(function () {
  var root = document.querySelector('[data-ww-library]');
  if (!root) return;
  var tools = root.querySelector('[data-ww-tools]');
  var list = root.querySelector('[data-ww-list]');
  var search = root.querySelector('[data-ww-search]');
  var sort = root.querySelector('[data-ww-sort]');
  var empty = root.querySelector('[data-ww-empty]');
  var reset = root.querySelector('[data-ww-reset]');
  var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-ww-filter]'));
  var items = Array.prototype.slice.call(root.querySelectorAll('[data-ww-work]'));
  if (!list || !items.length) return;
  if (tools) tools.hidden = false;

  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '');
  }
  items.forEach(function (el) { el._text = norm(el.textContent); });
  var state = { group: '', q: '', sort: 'editorial' };

  function apply() {
    var words = norm(state.q).split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (el) {
      var ok = (!state.group || el.getAttribute('data-group') === state.group) &&
        words.every(function (w) { return el._text.indexOf(w) !== -1; });
      el.hidden = !ok;
      if (ok) shown++;
    });
    var sorted = items.slice().sort(function (a, b) {
      if (state.sort === 'editorial') return a.getAttribute('data-order') - b.getAttribute('data-order');
      var da = a.getAttribute('data-date') || '', db = b.getAttribute('data-date') || '';
      if (!da && !db) return 0;
      if (!da) return 1;
      if (!db) return -1;
      return state.sort === 'new' ? (da < db ? 1 : da > db ? -1 : 0) : (da < db ? -1 : da > db ? 1 : 0);
    });
    sorted.forEach(function (el) { list.appendChild(el); });
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-ww-filter') === state.group;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (empty) empty.hidden = shown !== 0;
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { state.group = b.getAttribute('data-ww-filter'); apply(); });
  });
  if (search) search.addEventListener('input', function () { state.q = search.value; apply(); });
  if (sort) sort.addEventListener('change', function () { state.sort = sort.value; apply(); });
  if (reset) reset.addEventListener('click', function () {
    state = { group: '', q: '', sort: 'editorial' };
    if (search) search.value = '';
    if (sort) sort.value = 'editorial';
    apply();
  });
})();
