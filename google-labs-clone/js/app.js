/* Labs clone — app shell: routing, search, saved items, detail pages, experiment launcher */
(function () {
  'use strict';

  var EXPERIMENTS = Array.isArray(window.LABS_EXPERIMENTS) ? window.LABS_EXPERIMENTS : [];
  var byId = {};
  EXPERIMENTS.forEach(function (e) { byId[e.id] = e; });

  var STORAGE = {
    theme: 'labs.theme.v1',
    saved: 'labs.saved.v1'
  };

  var CATEGORY_ICONS = {
    All: '✨',
    Writing: '✍️',
    Image: '🖼️',
    Audio: '🎧',
    Games: '🎮',
    Space: '🪐',
    Code: '💻',
    Learning: '📚'
  };

  var state = {
    query: '',
    category: 'All',
    saved: loadSaved()
  };

  /* ---------------- helpers ---------------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function loadSaved() {
    try {
      var raw = localStorage.getItem(STORAGE.saved);
      var arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr.filter(function (id) { return !!byId[id]; }) : []);
    } catch (err) {
      return new Set();
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE.saved, JSON.stringify(Array.from(state.saved)));
    } catch (err) { /* storage unavailable — keep in-memory only */ }
  }

  function toast(message) {
    var el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  function gradient(exp, angle) {
    return 'linear-gradient(' + (angle || '135deg') + ', ' + exp.accent + ', ' + exp.accent2 + ')';
  }

  function bookmarkIcon(filled) {
    return filled
      ? '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2z"/></svg>'
      : '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2zm0 15-5-2.18L7 18V5h10v13z"/></svg>';
  }

  /* ---------------- theme ---------------- */

  function initTheme() {
    var stored = null;
    try { stored = localStorage.getItem(STORAGE.theme); } catch (err) { /* ignore */ }
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored || (prefersDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;

    $('#themeToggle').addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem(STORAGE.theme, next); } catch (err) { /* ignore */ }
      toast(next === 'dark' ? 'Dark mode on' : 'Light mode on');
    });
  }

  /* ---------------- chips / search ---------------- */

  function renderChips() {
    var cats = ['All'];
    EXPERIMENTS.forEach(function (e) {
      if (cats.indexOf(e.category) === -1) cats.push(e.category);
    });
    var wrap = $('#chips');
    wrap.innerHTML = cats.map(function (cat) {
      var icon = CATEGORY_ICONS[cat] || '•';
      return '<button class="chip' + (state.category === cat ? ' active' : '') + '" role="tab" aria-selected="' +
        (state.category === cat) + '" data-cat="' + escapeHtml(cat) + '">' +
        '<span aria-hidden="true">' + icon + '</span>' + escapeHtml(cat) + '</button>';
    }).join('');
  }

  function filteredExperiments() {
    var q = state.query.trim().toLowerCase();
    return EXPERIMENTS.filter(function (e) {
      if (state.category !== 'All' && e.category !== state.category) return false;
      if (!q) return true;
      var haystack = [e.name, e.tagline, e.category, e.description].join(' ').toLowerCase();
      return q.split(/\s+/).every(function (term) { return haystack.indexOf(term) !== -1; });
    });
  }

  /* ---------------- cards ---------------- */

  function cardHtml(exp, index) {
    var saved = state.saved.has(exp.id);
    return '' +
      '<article class="card" data-open="' + escapeHtml(exp.id) + '" tabindex="0" role="button" aria-label="Open ' + escapeHtml(exp.name) + '" style="animation-delay:' + Math.min(index * 35, 350) + 'ms">' +
        '<div class="card-art" style="background:' + gradient(exp) + '">' +
          '<span class="ring"></span><span class="ring r2"></span>' +
          '<span class="emoji" aria-hidden="true">' + exp.emoji + '</span>' +
        '</div>' +
        '<button class="save-btn' + (saved ? ' saved' : '') + '" data-save="' + escapeHtml(exp.id) + '" aria-label="' + (saved ? 'Remove ' + exp.name + ' from saved' : 'Save ' + exp.name) + '" aria-pressed="' + saved + '">' +
          bookmarkIcon(saved) +
        '</button>' +
        '<div class="card-body">' +
          '<div class="card-title-row">' +
            '<h3 class="card-title">' + escapeHtml(exp.name) + '</h3>' +
            (exp.isNew ? '<span class="new-dot">NEW</span>' : '') +
          '</div>' +
          '<p class="card-tagline">' + escapeHtml(exp.tagline) + '</p>' +
          '<div class="card-meta">' +
            '<span class="pill">' + escapeHtml(exp.category) + '</span>' +
            '<span>★ ' + escapeHtml(exp.stats.rating) + '</span>' +
            '<span class="users">' + escapeHtml(exp.stats.users) + ' users</span>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function featuredHtml(exp) {
    return '' +
      '<article class="featured-card" data-open="' + escapeHtml(exp.id) + '" tabindex="0" role="button" aria-label="Open ' + escapeHtml(exp.name) + '">' +
        '<div class="featured-art" style="background:' + gradient(exp, '120deg') + '">' +
          '<span class="orb" style="width:180px;height:180px;background:rgba(255,255,255,.18);left:-40px;top:-40px"></span>' +
          '<span class="orb" style="width:110px;height:110px;background:rgba(255,255,255,.14);right:20px;bottom:-20px"></span>' +
          '<span class="emoji-big" aria-hidden="true">' + exp.emoji + '</span>' +
        '</div>' +
        '<div class="featured-info">' +
          '<div class="badges">' +
            '<span class="badge new">★ Featured</span>' +
            (exp.isNew ? '<span class="badge new">New</span>' : '') +
            '<span class="badge cat">' + escapeHtml(exp.category) + '</span>' +
          '</div>' +
          '<h3>' + escapeHtml(exp.name) + '</h3>' +
          '<p>' + escapeHtml(exp.tagline) + '</p>' +
          '<div class="featured-cta">' +
            '<button class="btn btn-primary" data-open="' + escapeHtml(exp.id) + '">Try it now ↗</button>' +
            '<button class="btn btn-ghost' + (state.saved.has(exp.id) ? ' saved' : '') + '" data-save="' + escapeHtml(exp.id) + '">' +
              bookmarkIcon(state.saved.has(exp.id)) + '<span>' + (state.saved.has(exp.id) ? 'Saved' : 'Save') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* ---------------- home view ---------------- */

  function renderHome() {
    var list = filteredExperiments();
    var isFiltering = state.query.trim() !== '' || state.category !== 'All';

    var featuredSection = $('#featuredSection');
    var featuredExp = EXPERIMENTS.find(function (e) { return e.featured; }) || EXPERIMENTS[0];
    if (featuredExp && !isFiltering) {
      featuredSection.hidden = false;
      $('#featuredCard').innerHTML = featuredHtml(featuredExp);
    } else {
      featuredSection.hidden = true;
      $('#featuredCard').innerHTML = '';
    }

    $('#gridTitle').textContent = state.query.trim()
      ? 'Results for “' + state.query.trim() + '”'
      : (state.category === 'All' ? 'Experiments' : state.category + ' experiments');
    $('#resultCount').textContent = list.length + (list.length === 1 ? ' experiment' : ' experiments');

    var grid = $('#grid');
    grid.innerHTML = list.map(cardHtml).join('');
    $('#emptyState').hidden = list.length > 0;
    renderChips();
    updateSavedBadge();
  }

  /* ---------------- saved view ---------------- */

  function renderSaved() {
    var items = EXPERIMENTS.filter(function (e) { return state.saved.has(e.id); });
    $('#savedGrid').innerHTML = items.map(cardHtml).join('');
    $('#savedEmpty').hidden = items.length > 0;
    $('#savedGrid').style.display = items.length ? '' : 'none';
    $('#savedSummary').textContent = items.length
      ? items.length + (items.length === 1 ? ' experiment saved' : ' experiments saved')
      : '';
    updateSavedBadge();
  }

  function updateSavedBadge() {
    $('#savedCount').textContent = String(state.saved.size);
  }

  /* ---------------- saving ---------------- */

  function toggleSave(id) {
    var exp = byId[id];
    if (!exp) return;
    if (state.saved.has(id)) {
      state.saved.delete(id);
      toast('Removed ' + exp.name + ' from saved');
    } else {
      state.saved.add(id);
      toast('Saved ' + exp.name);
    }
    persistSaved();
    refreshCurrentView();
  }

  function refreshCurrentView() {
    var route = parseRoute();
    if (route.name === 'home') renderHome();
    else if (route.name === 'saved') renderSaved();
    else if (route.name === 'experiment') renderDetail(route.id, true);
    updateSavedBadge();
  }

  /* ---------------- detail view ---------------- */

  function renderDetail(id, isRefresh) {
    var exp = byId[id];
    if (!exp) {
      location.hash = '#/';
      return;
    }
    if (!isRefresh) window.scrollTo(0, 0);

    var saved = state.saved.has(exp.id);

    $('#detailHero').style.background = gradient(exp, '120deg');
    $('#detailHero').innerHTML = '' +
      '<div class="hero-emoji" aria-hidden="true">' + exp.emoji + '</div>' +
      '<div class="hero-text">' +
        '<div class="badges">' +
          (exp.isNew ? '<span class="badge">New</span>' : '') +
          '<span class="badge">' + escapeHtml(exp.category) + '</span>' +
          '<span class="badge">★ ' + escapeHtml(exp.stats.rating) + '</span>' +
        '</div>' +
        '<h1>' + escapeHtml(exp.name) + '</h1>' +
        '<p>' + escapeHtml(exp.tagline) + '</p>' +
      '</div>';

    $('#detailSaveBtn').className = 'btn btn-ghost' + (saved ? ' saved' : '');
    $('#detailSaveBtn').innerHTML = bookmarkIcon(saved) + '<span>' + (saved ? 'Saved' : 'Save') + '</span>';
    $('#detailSaveBtn').dataset.save = exp.id;
    $('#detailLaunchBtn').dataset.launch = exp.id;

    var related = EXPERIMENTS.filter(function (e) {
      return e.id !== exp.id && e.category === exp.category;
    });
    EXPERIMENTS.forEach(function (e) {
      if (related.length >= 3) return;
      if (e.id !== exp.id && related.indexOf(e) === -1) related.push(e);
    });
    related = related.slice(0, 3);

    $('#detailBody').innerHTML = '' +
      '<div class="detail-main">' +
        '<div class="panel">' +
          '<h2>About this experiment</h2>' +
          '<p>' + escapeHtml(exp.description) + '</p>' +
        '</div>' +
        '<div class="panel">' +
          '<h2>What’s inside</h2>' +
          '<ul class="check-list">' +
            exp.highlights.map(function (h) {
              return '<li><span class="check" aria-hidden="true">✓</span><span>' + escapeHtml(h) + '</span></li>';
            }).join('') +
          '</ul>' +
        '</div>' +
        '<div class="panel">' +
          '<h2>Try this</h2>' +
          '<ul class="tip-list">' +
            exp.tips.map(function (t) { return '<li>' + escapeHtml(t) + '</li>'; }).join('') +
          '</ul>' +
        '</div>' +
        (related.length ? '' +
          '<div class="related">' +
            '<h2>More like this</h2>' +
            '<div class="grid">' + related.map(cardHtml).join('') + '</div>' +
          '</div>' : '') +
      '</div>' +
      '<aside class="detail-side">' +
        '<div class="panel">' +
          '<h2>At a glance</h2>' +
          '<div class="stats-row">' +
            '<div class="stat-box"><div class="val">' + escapeHtml(exp.stats.users) + '</div><div class="lbl">Users</div></div>' +
            '<div class="stat-box"><div class="val">★ ' + escapeHtml(exp.stats.rating) + '</div><div class="lbl">Rating</div></div>' +
            '<div class="stat-box"><div class="val" style="font-size:13px;padding-top:4px">' + escapeHtml(exp.stats.updated) + '</div><div class="lbl">Updated</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="panel">' +
          '<h2>Ready to play?</h2>' +
          '<p class="lead">Everything runs right here in your browser — nothing is uploaded, and there is no sign-up.</p>' +
          '<button class="btn btn-primary" data-launch="' + escapeHtml(exp.id) + '" style="width:100%">Launch experiment ↗</button>' +
        '</div>' +
      '</aside>';
  }

  /* ---------------- experiment overlay ---------------- */

  var overlay, frame, frameTitle;
  var activeExperiment = null;
  var lastFocus = null;

  function buildSrcdoc(exp) {
    var tpl = document.getElementById(exp.template);
    if (!tpl) {
      return '<!DOCTYPE html><html><body style="font-family:system-ui;padding:32px"><h2>Experiment unavailable</h2><p>Template “' +
        escapeHtml(exp.template) + '” was not found.</p></body></html>';
    }
    var html = tpl.innerHTML.trim();
    // Match the sandbox's colour scheme to the app's current theme so the experiment
    // doesn't clash with the surrounding shell.
    var isDark = document.documentElement.dataset.theme === 'dark';
    html = html.replace(/@media\s*\(prefers-color-scheme:\s*dark\)/g, isDark ? '@media all' : '@media not all');
    // Templates contain <meta>/<title>/<style> first, so prepending the doctype lets the
    // browser restore the head/body structure on parse (and avoids quirks mode).
    return '<!DOCTYPE html>\n' + html;
  }

  function launchExperiment(id) {
    var exp = byId[id];
    if (!exp) return;
    activeExperiment = exp;
    lastFocus = document.activeElement;
    frameTitle.textContent = exp.emoji + '  ' + exp.name + ' — sandboxed experiment';
    frame.srcdoc = buildSrcdoc(exp);
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#frameClose').focus();
  }

  function closeExperiment() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    frame.srcdoc = '<!DOCTYPE html><html><body></body></html>';
    activeExperiment = null;
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function initOverlay() {
    overlay = $('#experimentOverlay');
    frame = $('#experimentFrame');
    frameTitle = $('#frameTitle');

    $('#frameClose').addEventListener('click', closeExperiment);
    $('#frameReload').addEventListener('click', function () {
      if (!activeExperiment) return;
      var exp = activeExperiment;
      frame.srcdoc = '<!DOCTYPE html><html><body></body></html>';
      setTimeout(function () { frame.srcdoc = buildSrcdoc(exp); }, 60);
      toast('Restarted ' + exp.name);
    });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeExperiment();
    });
  }

  /* ---------------- routing ---------------- */

  function parseRoute() {
    var hash = location.hash.replace(/^#/, '');
    if (!hash || hash === '/') return { name: 'home' };
    if (hash === '/saved') return { name: 'saved' };
    var m = hash.match(/^\/experiment\/([^/?#]+)/);
    if (m) return { name: 'experiment', id: decodeURIComponent(m[1]) };
    return { name: 'home' };
  }

  function showView(name) {
    ['home', 'saved', 'detail'].forEach(function (v) {
      var el = document.getElementById('view-' + v);
      el.hidden = v !== name;
    });
  }

  function renderRoute() {
    var route = parseRoute();
    if (route.name === 'experiment' && !byId[route.id]) {
      location.hash = '#/';
      return;
    }
    $all('.nav-link').forEach(function (a) {
      var isActive = (route.name === 'saved' && a.dataset.nav === 'saved') ||
                     (route.name !== 'saved' && a.dataset.nav === 'home');
      a.classList.toggle('active', isActive);
    });

    if (route.name === 'saved') {
      showView('saved');
      renderSaved();
      window.scrollTo(0, 0);
    } else if (route.name === 'experiment') {
      showView('detail');
      renderDetail(route.id, false);
    } else {
      showView('home');
      renderHome();
    }
  }

  /* ---------------- global events ---------------- */

  function navigate(id) {
    location.hash = '#/experiment/' + encodeURIComponent(id);
  }

  function initEvents() {
    document.addEventListener('click', function (e) {
      var saveBtn = e.target.closest('[data-save]');
      if (saveBtn) {
        e.preventDefault();
        e.stopPropagation();
        toggleSave(saveBtn.dataset.save);
        return;
      }
      var launchEl = e.target.closest('[data-launch]');
      if (launchEl) {
        e.preventDefault();
        e.stopPropagation();
        launchExperiment(launchEl.dataset.launch);
        return;
      }
      var openEl = e.target.closest('[data-open]');
      if (openEl) {
        e.preventDefault();
        navigate(openEl.dataset.open);
        return;
      }
      var chip = e.target.closest('[data-cat]');
      if (chip) {
        state.category = chip.dataset.cat;
        renderHome();
        return;
      }
      var footerLink = e.target.closest('[data-footer-link]');
      if (footerLink) {
        e.preventDefault();
        toast('Just a decorative link — this is a demo clone.');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!overlay.hidden) { closeExperiment(); return; }
        var search = $('#searchInput');
        if (document.activeElement === search && search.value) {
          search.value = '';
          state.query = '';
          renderHome();
        }
        return;
      }
      if (e.key === '/' && overlay.hidden) {
        var tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (parseRoute().name === 'home') {
          e.preventDefault();
          $('#searchInput').focus();
        }
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-open][role="button"]')) {
        e.preventDefault();
        navigate(e.target.dataset.open);
      }
    });

    var searchInput = $('#searchInput');
    searchInput.addEventListener('input', function () {
      state.query = searchInput.value;
      if (parseRoute().name !== 'home') location.hash = '#/';
      renderHome();
    });

    $('#avatarBtn').addEventListener('click', function () {
      toast('Signed in as Demo User (not really — this is a local demo).');
    });
  }

  /* ---------------- boot ---------------- */

  function init() {
    initTheme();
    initOverlay();
    initEvents();
    window.addEventListener('hashchange', renderRoute);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { /* fonts loaded */ });
    }
    renderRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
