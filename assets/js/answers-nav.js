/* Answers topic navigation and local search.
   Works on top of server-rendered HTML: without JS every question is visible and topic
   links are plain anchors. With JS: one topic at a time (or all), text search over title and
   description, live counters, "nothing found" state. The URL hash (#topic-<id>) keeps the
   choice shareable without creating new indexable URLs. */
(function () {
  var root = document.querySelector('.answers-index--nav') || document.querySelector('.answers-index');
  if (!root) return;
  var tools = root.querySelector('[data-answers-tools]');
  var search = root.querySelector('[data-answers-search]');
  var select = root.querySelector('[data-answers-select]');
  var empty = root.querySelector('[data-answers-empty]');
  var reset = root.querySelector('[data-answers-reset]');
  var links = Array.prototype.slice.call(root.querySelectorAll('[data-topic-link]'));
  var groups = Array.prototype.slice.call(root.querySelectorAll('.answers-group'));
  if (tools) tools.hidden = false;

  var state = { topic: '', q: '' };

  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '');
  }
  groups.forEach(function (g) {
    Array.prototype.forEach.call(g.querySelectorAll('[data-answer]'), function (a) {
      a._text = norm(a.textContent);
    });
  });

  function apply() {
    var words = norm(state.q).split(/\s+/).filter(Boolean);
    var total = 0;
    groups.forEach(function (g) {
      var inTopic = !state.topic || g.getAttribute('data-topic') === state.topic;
      var shown = 0;
      Array.prototype.forEach.call(g.querySelectorAll('[data-answer]'), function (a) {
        var ok = inTopic && words.every(function (w) { return a._text.indexOf(w) !== -1; });
        a.hidden = !ok;
        if (ok) shown++;
      });
      g.hidden = shown === 0;
      var c = g.querySelector('[data-count]');
      if (c) c.textContent = shown;
      total += shown;
    });
    if (empty) empty.hidden = total !== 0;
    links.forEach(function (l) {
      var on = l.getAttribute('data-topic-link') === state.topic;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    if (select && select.value !== state.topic) select.value = state.topic;
  }

  function setTopic(id, fromHash) {
    if (id && !root.querySelector('.answers-group[data-topic="' + id + '"]')) id = '';
    state.topic = id;
    apply();
    if (!fromHash) {
      var url = location.pathname + location.search + (id ? '#topic-' + id : '');
      try { history.replaceState(null, '', url); } catch (e) { /* ignore */ }
    }
  }

  links.forEach(function (l) {
    l.addEventListener('click', function (e) {
      e.preventDefault();
      setTopic(l.getAttribute('data-topic-link'));
      var list = root.querySelector('[data-answers-list]');
      if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView({ block: 'start' });
    });
  });
  if (select) select.addEventListener('change', function () { setTopic(select.value); });
  if (search) search.addEventListener('input', function () { state.q = search.value; apply(); });
  if (reset) reset.addEventListener('click', function () {
    state.q = ''; if (search) { search.value = ''; search.focus(); }
    setTopic('');
  });

  var m = /^#topic-([a-z0-9_-]+)$/.exec(location.hash);
  setTopic(m ? m[1] : '', true);
  window.addEventListener('hashchange', function () {
    var h = /^#topic-([a-z0-9_-]+)$/.exec(location.hash);
    setTopic(h ? h[1] : '', true);
  });
})();
