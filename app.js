/* ==========================================================================
   KTCT Mác – Lênin · 560 câu trắc nghiệm
   Ứng dụng tĩnh, không phụ thuộc thư viện ngoài. Dữ liệu ở data.js.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Hằng số & tiện ích
     ------------------------------------------------------------------------ */
  const DATA = (window.KTCT_DATA && Array.isArray(window.KTCT_DATA.questions)) ? window.KTCT_DATA.questions : [];
  const TOTAL = DATA.length;
  const QUIZ_LEN = 40;
  const EXAM_MS = 60 * 60 * 1000;
  const LETTERS = ['A', 'B', 'C', 'D'];

  const CHAPTERS = [
    { n: 1, name: 'Đối tượng, phương pháp nghiên cứu và chức năng của kinh tế chính trị Mác – Lênin', short: 'Đối tượng, phương pháp & chức năng', desc: 'Nhập môn: đối tượng, phương pháp nghiên cứu và chức năng của môn học.', a: '#0a6cff', b: '#6a5cff', shadow: 'rgba(10,108,255,.62)', glow: 'rgba(10,108,255,.16)' },
    { n: 2, name: 'Hàng hóa, thị trường và vai trò của các chủ thể tham gia thị trường', short: 'Hàng hóa, thị trường & các chủ thể', desc: 'Nền tảng kinh tế hàng hóa: giá trị, giá cả, thị trường và các chủ thể.', a: '#0ea5a5', b: '#0a7cff', shadow: 'rgba(14,140,170,.55)', glow: 'rgba(14,165,165,.16)' },
    { n: 3, name: 'Giá trị thặng dư trong nền kinh tế thị trường', short: 'Giá trị thặng dư', desc: 'Học thuyết giá trị thặng dư — trái tim của kinh tế chính trị Mác – Lênin.', a: '#f08c2e', b: '#ef5a6f', shadow: 'rgba(239,110,80,.55)', glow: 'rgba(240,140,46,.18)' },
    { n: 4, name: 'Cạnh tranh và độc quyền trong nền kinh tế thị trường', short: 'Cạnh tranh & độc quyền', desc: 'Quy luật cạnh tranh, độc quyền và độc quyền nhà nước trong CNTB.', a: '#7c5cff', b: '#b44cf0', shadow: 'rgba(124,92,255,.55)', glow: 'rgba(140,92,255,.17)' },
    { n: 5, name: 'Kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam', short: 'KTTT định hướng XHCN ở Việt Nam', desc: 'Nền kinh tế thị trường đặc thù của Việt Nam theo định hướng XHCN.', a: '#e0457b', b: '#f08c2e', shadow: 'rgba(224,69,123,.52)', glow: 'rgba(240,98,168,.16)' },
    { n: 6, name: 'Công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế của Việt Nam', short: 'CNH, HĐH & hội nhập quốc tế', desc: 'Công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế của Việt Nam.', a: '#0e9f6e', b: '#0fb5a5', shadow: 'rgba(14,159,110,.55)', glow: 'rgba(14,159,110,.16)' }
  ];
  const CH = new Map(CHAPTERS.map(c => [c.n, c]));
  const chTotal = {};
  CHAPTERS.forEach(c => { chTotal[c.n] = 0; });

  const qById = new Map();
  DATA.forEach((q, i) => {
    q._i = i;
    qById.set(q.id, q);
    if (chTotal[q.chapter] != null) chTotal[q.chapter]++;
  });

  const IC = {
    check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    checkLg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2h6"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/></svg>',
    chevDown: '<svg class="rev-chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    saved: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    save: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/></svg>',
    chat: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function reduceMotion() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function isCompact() { return window.matchMedia('(max-width: 1126px)').matches; }

  function fmtTime(ms) {
    const totalSec = clamp(Math.ceil(ms / 1000), 0, 3600);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  /* ------------------------------------------------------------------------
     Lưu trữ (localStorage, fallback bộ nhớ trong)
     ------------------------------------------------------------------------ */
  const K = {
    progress: 'ktct.progress.v1',
    exam: 'ktct.exam.v1',
    result: 'ktct.result.v1',
    resultUi: 'ktct.resultui.v1',
    profile: 'ktct.profile.v1',
    view: 'ktct.view.v1',
    scope: 'ktct.scope.v1',
    feedback: 'ktct.feedback.v1'
  };
  const memStore = {};
  const store = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        if (raw != null) return JSON.parse(raw);
      } catch (e) { /* localStorage bị chặn: dùng bản sao trong bộ nhớ */ }
      return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : fallback;
    },
    set(key, val) {
      memStore[key] = val;
      try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* bỏ qua */ }
    },
    del(key) {
      delete memStore[key];
      try { window.localStorage.removeItem(key); } catch (e) { /* bỏ qua */ }
    }
  };

  /* ------------------------------------------------------------------------
     Trạng thái + chuẩn hoá dữ liệu đã lưu
     ------------------------------------------------------------------------ */
  function loadProgress() {
    const p = store.get(K.progress, null);
    const out = { solved: {}, wrong: {}, last: {} };
    if (!p || typeof p !== 'object') return out;
    DATA.forEach(q => {
      const s = p.solved && p.solved[q.id];
      if (s && Number.isInteger(s.picked) && s.picked === q.correct) out.solved[q.id] = { picked: s.picked, at: s.at || 0 };
      const w = p.wrong && p.wrong[q.id];
      if (Array.isArray(w)) {
        const list = w.filter(i => Number.isInteger(i) && i >= 0 && i < 4 && i !== q.correct);
        if (list.length) out.wrong[q.id] = list;
      }
    });
    if (p.last && typeof p.last === 'object') {
      Object.keys(p.last).forEach(k => {
        const n = Number(k);
        const q = typeof p.last[k] === 'string' ? qById.get(p.last[k]) : null;
        if (q && q.chapter === n) out.last[n] = q.id;
      });
    }
    return out;
  }
  function loadProfile() {
    const p = store.get(K.profile, null);
    if (!p || typeof p !== 'object') return null;
    const name = typeof p.name === 'string' ? p.name.trim() : '';
    const klass = typeof p.klass === 'string' ? p.klass.trim() : '';
    if (!name || !klass) return null;
    return { name: name.slice(0, 40), klass: klass.slice(0, 30) };
  }
  function normalizeExam(ex) {
    if (!ex || typeof ex !== 'object') return null;
    if (!(ex.scopeKey === 'random' || /^c[1-6]$/.test(ex.scopeKey))) return null;
    if (!Array.isArray(ex.qids) || ex.qids.length !== QUIZ_LEN || new Set(ex.qids).size !== QUIZ_LEN) return null;
    if (!ex.qids.every(id => qById.has(id))) return null;
    if (!Array.isArray(ex.orders) || ex.orders.length !== QUIZ_LEN) return null;
    for (const o of ex.orders) {
      if (!Array.isArray(o) || o.length !== 4 || new Set(o).size !== 4 || !o.every(i => i >= 0 && i <= 3)) return null;
    }
    if (!Array.isArray(ex.answers) || ex.answers.length !== QUIZ_LEN) return null;
    if (!ex.answers.every(a => Number.isInteger(a) && a >= -1 && a <= 3)) return null;
    if (typeof ex.startedAt !== 'number' || typeof ex.endAt !== 'number') return null;
    if (!Number.isInteger(ex.cur) || ex.cur < 0 || ex.cur >= QUIZ_LEN) ex.cur = 0;
    ex.title = examTitle(ex.scopeKey);
    return ex;
  }
  function normalizeResult(r) {
    if (!r || typeof r !== 'object' || !Array.isArray(r.items) || r.items.length !== QUIZ_LEN) return null;
    if (!(r.scopeKey === 'random' || /^c[1-6]$/.test(r.scopeKey))) return null;
    if (!Number.isInteger(r.correct) || typeof r.total !== 'number' || typeof r.submittedAt !== 'number') return null;
    const ok = r.items.every(it => it && qById.has(it.qid) && Array.isArray(it.order) && it.order.length === 4 && Number.isInteger(it.picked) && it.picked >= -1 && it.picked <= 3);
    if (!ok) return null;
    r.wrong = Number.isInteger(r.wrong) ? r.wrong : r.items.filter(it => it.picked >= 0 && it.picked !== qById.get(it.qid).correct).length;
    r.blank = Number.isInteger(r.blank) ? r.blank : r.items.filter(it => it.picked < 0).length;
    r.elapsedMs = typeof r.elapsedMs === 'number' ? r.elapsedMs : 0;
    r.title = examTitle(r.scopeKey);
    return r;
  }
  function examTitle(scopeKey) {
    if (scopeKey === 'random') return 'Đề ngẫu nhiên · ' + TOTAL + ' câu';
    const c = CH.get(+String(scopeKey).slice(1));
    return c ? 'Chương ' + c.n + ' · ' + c.short : 'Đề ngẫu nhiên · ' + TOTAL + ' câu';
  }
  function scopeLabel(key) {
    if (key === 'random') return 'Đề ngẫu nhiên';
    const c = CH.get(+String(key).slice(1));
    return c ? 'Chương ' + c.n : 'Đề ngẫu nhiên';
  }
  function scopeLongLabel(key) {
    if (key === 'random') return 'Đề ngẫu nhiên · ' + TOTAL + ' câu';
    const c = CH.get(+String(key).slice(1));
    return c ? 'Chương ' + c.n + ' · ' + c.short : '';
  }

  const state = {
    view: 'study',
    progress: loadProgress(),
    profile: loadProfile(),
    exam: normalizeExam(store.get(K.exam, null)),
    result: normalizeResult(store.get(K.result, null)),
    resultUi: (function () { const u = store.get(K.resultUi, null); return u && typeof u === 'object' ? u : null; })(),
    scope: (function () { const s = store.get(K.scope, 'random'); return (s === 'random' || /^c[1-6]$/.test(s)) ? s : 'random'; })(),
    activeKey: 'test',
    spyLockUntil: 0,
    draft: null,
    submitting: false,
    studyFilter: 'all',
    studyQuery: '',
    reviewFilter: 'all'
  };

  /* ------------------------------------------------------------------------
     DOM cache
     ------------------------------------------------------------------------ */
  let toc, pill, tocChapters, chaptersEl, studyView, testView, setupEl, studyToolsEl, readbarFill, progressFill, progressBar, progressText, heroProgress, heroGreet, userChip, heroStudyLabel;

  function cacheDom() {
    toc = $('#toc');
    pill = $('#tocPill');
    tocChapters = $('#tocChapters');
    chaptersEl = $('#chapters');
    studyView = $('#studyView');
    testView = $('#testView');
    setupEl = $('#thi-thu');
    studyToolsEl = $('#studyTools');
    readbarFill = $('#readbarFill');
    progressFill = $('#progressFill');
    progressBar = $('#progressBar');
    progressText = $('#progressText');
    heroProgress = $('#heroProgress');
    heroGreet = $('#heroGreet');
    userChip = $('#userChip');
    heroStudyLabel = $('#heroStudyLabel');
  }

  /* ------------------------------------------------------------------------
     Chrome: TOC, hồ sơ, tiến độ, hero
     ------------------------------------------------------------------------ */
  function chapterStyle(c) {
    return '--ch-a:' + c.a + ';--ch-b:' + c.b + ';--ch-shadow:' + c.shadow + ';--ch-glow:' + c.glow;
  }

  function buildToc() {
    tocChapters.innerHTML = CHAPTERS.map(c =>
      '<button type="button" class="toc-item" data-act="toc" data-target="c' + c.n + '">' +
        '<span class="toc-ico" aria-hidden="true">0' + c.n + '</span>' +
        '<span class="toc-label"><strong>Chương ' + c.n + '</strong>' +
        '<small data-chsmall="' + c.n + '">' + chTotal[c.n] + ' câu · đúng 0</small></span>' +
      '</button>'
    ).join('');
  }

  function renderProfileUi() {
    const p = state.profile;
    if (!p) {
      userChip.hidden = true; userChip.innerHTML = '';
      heroGreet.hidden = true; heroGreet.textContent = '';
      return;
    }
    const initial = (Array.from(p.name.trim())[0] || '?').toUpperCase();
    userChip.hidden = false;
    userChip.innerHTML = '<button type="button" class="user-chip-btn" data-act="edit-profile" title="Chỉnh sửa hoặc xóa thông tin">' +
      '<span class="avatar" aria-hidden="true">' + esc(initial) + '</span>' +
      '<span>Chào <b>' + esc(p.name) + '</b> · ' + esc(p.klass) + '</span>' +
    '</button>';
    heroGreet.hidden = false;
    heroGreet.textContent = 'Chào ' + p.name + ' · ' + p.klass + ' 👋';
  }

  function firstUnsolvedIndex() {
    for (let i = 0; i < TOTAL; i++) if (!state.progress.solved[DATA[i].id]) return i;
    return -1;
  }

  function updateProgressUi() {
    const perCh = {};
    CHAPTERS.forEach(c => { perCh[c.n] = 0; });
    let solvedCount = 0;
    DATA.forEach(q => {
      if (state.progress.solved[q.id]) {
        solvedCount++;
        if (perCh[q.chapter] != null) perCh[q.chapter]++;
      }
    });
    const pct = TOTAL ? (solvedCount / TOTAL * 100) : 0;
    progressFill.style.width = pct + '%';
    progressBar.setAttribute('aria-valuemax', String(TOTAL));
    progressBar.setAttribute('aria-valuenow', String(solvedCount));
    progressText.textContent = solvedCount + '/' + TOTAL + ' câu';
    heroProgress.textContent = 'Đã đúng ' + solvedCount + '/' + TOTAL + ' câu';

    // nút hero
    const idx = firstUnsolvedIndex();
    if (idx === -1) heroStudyLabel.textContent = 'Ôn lại từ đầu';
    else if (solvedCount === 0) heroStudyLabel.textContent = 'Bắt đầu học';
    else heroStudyLabel.textContent = 'Học tiếp · Câu ' + (idx + 1);

    // từng chương
    CHAPTERS.forEach(c => {
      const tot = chTotal[c.n] || 0;
      const done = perCh[c.n] || 0;
      const small = tocChapters.querySelector('[data-chsmall="' + c.n + '"]');
      if (small) small.textContent = tot + ' câu · đúng ' + done;
      const pEl = document.getElementById('chProg-' + c.n);
      if (pEl) pEl.textContent = done + '/' + tot;
      const bar = document.getElementById('chBar-' + c.n);
      if (bar) bar.style.width = (tot ? done / tot * 100 : 0) + '%';
    });
    updateStudyToolCounts();
  }

  /* ------------------------------------------------------------------------
     Tìm kiếm & lọc câu hỏi (phần học)
     ------------------------------------------------------------------------ */
  function studyCounts() {
    let solved = 0, wrong = 0;
    DATA.forEach(q => {
      if (state.progress.solved[q.id]) solved++;
      else if ((state.progress.wrong[q.id] || []).length) wrong++;
    });
    return { all: TOTAL, unsolved: TOTAL - solved, wrong: wrong, solved: solved };
  }

  function updateStudyToolCounts() {
    if (!studyToolsEl) return;
    const c = studyCounts();
    Object.keys(c).forEach(k => {
      const el = studyToolsEl.querySelector('[data-fcount="' + k + '"]');
      if (el) el.textContent = String(c[k]);
    });
  }

  function renderStudyTools() {
    if (!studyToolsEl) return;
    const c = studyCounts();
    const f = state.studyFilter;
    const filters = [
      { id: 'all', label: 'Tất cả', count: c.all },
      { id: 'unsolved', label: 'Chưa đúng', count: c.unsolved },
      { id: 'wrong', label: 'Thử lại', count: c.wrong },
      { id: 'solved', label: 'Đã đúng', count: c.solved }
    ];
    studyToolsEl.innerHTML = '<div class="tools-panel">' +
      '<div class="tools-top">' +
        '<div class="search-box">' +
          '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>' +
          '<input id="studySearch" type="search" placeholder="Tìm câu hỏi, từ khóa hoặc số câu (vd: 45, thặng dư)..." value="' + esc(state.studyQuery) + '" aria-label="Tìm kiếm câu hỏi">' +
          '<button type="button" class="search-clear" id="studySearchClear" data-act="clear-search" aria-label="Xóa tìm kiếm"' + (state.studyQuery ? '' : ' hidden') + '>' + IC.x + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="tools-bot">' +
        '<div class="filter-pills" role="group" aria-label="Lọc theo trạng thái">' +
          filters.map(it =>
            '<button type="button" class="filter-pill' + (f === it.id ? ' is-active' : '') + '" data-act="filter-study" data-filter="' + it.id + '" aria-pressed="' + (f === it.id) + '">' +
              esc(it.label) + ' <b data-fcount="' + it.id + '">' + it.count + '</b>' +
            '</button>'
          ).join('') +
        '</div>' +
        '<span class="tools-count" id="studyMatchCount">Hiển thị ' + TOTAL + '/' + TOTAL + ' câu</span>' +
      '</div>' +
    '</div>';
  }

  function applyStudyFilter() {
    if (!chaptersEl) return;
    const rawQ = state.studyQuery.trim().toLowerCase();
    const numMatch = rawQ.match(/^(?:câu\s*)?(\d+)$/i);
    const targetNum = numMatch ? Number(numMatch[1]) : 0;
    const f = state.studyFilter;
    let shown = 0;

    $$('.chapter', chaptersEl).forEach(sec => {
      let chShown = 0;
      $$('.q-card', sec).forEach(card => {
        const q = qById.get(card.dataset.qid);
        if (!q) return;
        const solved = !!state.progress.solved[q.id];
        const hasWrong = (state.progress.wrong[q.id] || []).length > 0;
        let okStatus = true;
        if (f === 'unsolved') okStatus = !solved;
        else if (f === 'wrong') okStatus = !solved && hasWrong;
        else if (f === 'solved') okStatus = solved;

        let okQuery = true;
        if (rawQ) {
          if (targetNum > 0 && q._i + 1 === targetNum) okQuery = true;
          else {
            const hay = (q.stem + ' ' + q.options.join(' ') + ' ' + q.explain + ' ' + q.source).toLowerCase();
            okQuery = hay.indexOf(rawQ) !== -1;
          }
        }
        const vis = okStatus && okQuery;
        card.hidden = !vis;
        if (vis) { chShown++; shown++; }
      });
      sec.hidden = chShown === 0;
    });

    let emptyEl = document.getElementById('studyEmpty');
    if (shown === 0) {
      if (!emptyEl) {
        emptyEl = document.createElement('div');
        emptyEl.id = 'studyEmpty';
        emptyEl.className = 'study-empty';
        emptyEl.innerHTML = '<p>Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại.</p>' +
          '<button type="button" class="btn btn-glass btn-sm" data-act="clear-filters">Xem lại tất cả ' + TOTAL + ' câu</button>';
        chaptersEl.appendChild(emptyEl);
      }
      emptyEl.hidden = false;
    } else if (emptyEl) {
      emptyEl.hidden = true;
    }

    const cntEl = document.getElementById('studyMatchCount');
    if (cntEl) cntEl.textContent = 'Hiển thị ' + shown + '/' + TOTAL + ' câu';
    const clrEl = document.getElementById('studySearchClear');
    if (clrEl) clrEl.hidden = !state.studyQuery;
    updateReadbar();
  }

  function showModalEl(dlg) {
    try {
      if (typeof dlg.showModal === 'function') { if (!dlg.open) dlg.showModal(); }
      else dlg.setAttribute('open', '');
    } catch (e) { dlg.setAttribute('open', ''); }
  }
  function closeModalEl(dlg) {
    try {
      if (dlg.open && typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    } catch (e) { /* bỏ qua */ }
    dlg.oncancel = null;
  }

  function chapterProgressCounts(n) {
    let total = 0, solved = 0, retry = 0;
    DATA.forEach(q => {
      if (q.chapter !== n) return;
      total++;
      if (state.progress.solved[q.id]) solved++;
      else if ((state.progress.wrong[q.id] || []).length) retry++;
    });
    return { total: total, solved: solved, retry: retry, touched: solved + retry };
  }

  function doChapterReset(n) {
    const ch = CH.get(n);
    if (!ch) return;
    const before = chapterProgressCounts(n);
    DATA.forEach(q => {
      if (q.chapter !== n) return;
      delete state.progress.solved[q.id];
      delete state.progress.wrong[q.id];
    });
    if (state.progress.last) delete state.progress.last[n];
    persistProgress();
    renderChapters();
    updateProgressUi();
    applyStudyFilter();
    closeModalEl($('#modal'));
    showToast('Đã xóa tiến độ Chương ' + n + ' (' + before.touched + ' câu) · các chương khác giữ nguyên.');
  }

  function chapterResetDialog(confirmCh) {
    const dlg = $('#modal');
    const ch = confirmCh ? CH.get(confirmCh) : null;
    const closeDlg = () => closeModalEl(dlg);
    if (ch) {
      const c = chapterProgressCounts(ch.n);
      const detail = c.solved + ' câu đã đúng' + (c.retry ? ' và ' + c.retry + ' câu đang thử lại' : '');
      dlg.innerHTML = '<div class="dialog-card" role="document">' +
        '<h3 id="modalTitle">Xóa tiến độ Chương ' + ch.n + '?</h3>' +
        '<p>Chỉ tiến độ học của <b>Chương ' + ch.n + ' · ' + esc(ch.short) + '</b> (' + c.total + ' câu) bị xóa: ' + detail + '. Các chương khác, bài thi thử và thông tin đã lưu vẫn giữ nguyên.</p>' +
        '<div class="reset-confirm-note">Sau khi xóa, các câu trong Chương ' + ch.n + ' sẽ trở về trạng thái “Chưa làm”.</div>' +
        '<div class="dialog-actions">' +
          '<button type="button" class="btn btn-glass" data-act="reset-back">Quay lại</button>' +
          '<button type="button" class="btn btn-danger" data-act="reset-confirm" data-ch="' + ch.n + '">Xóa Chương ' + ch.n + '</button>' +
        '</div>' +
      '</div>';
    } else {
      const rows = CHAPTERS.map(c => {
        const cc = chapterProgressCounts(c.n);
        const meta = cc.touched === 0
          ? 'Chưa có tiến độ để xóa'
          : 'Đúng ' + cc.solved + '/' + cc.total + ' câu' + (cc.retry ? ' · thử lại ' + cc.retry + ' câu' : '');
        return '<button type="button" class="reset-row' + (cc.touched === 0 ? ' is-empty' : '') + '" data-act="reset-pick" data-ch="' + c.n + '"' + (cc.touched === 0 ? ' disabled' : '') + '>' +
          '<span class="reset-row-num" aria-hidden="true">0' + c.n + '</span>' +
          '<span class="reset-row-body"><strong>Chương ' + c.n + ' · ' + esc(c.short) + '</strong><small>' + meta + '</small></span>' +
          '<span class="reset-row-go" aria-hidden="true">' + IC.arrowR + '</span>' +
        '</button>';
      }).join('');
      dlg.innerHTML = '<div class="dialog-card" role="document">' +
        '<h3 id="modalTitle">Đặt lại tiến độ theo chương</h3>' +
        '<p>Chọn một chương để xóa tiến độ học của riêng chương đó. Các chương khác, bài thi thử và thông tin cá nhân không bị ảnh hưởng.</p>' +
        '<div class="reset-list">' + rows + '</div>' +
        '<div class="dialog-actions">' +
          '<button type="button" class="btn btn-glass" data-dlg="cancel">Đóng</button>' +
        '</div>' +
      '</div>';
      const cancel = dlg.querySelector('[data-dlg="cancel"]');
      if (cancel) cancel.addEventListener('click', closeDlg);
    }
    dlg.oncancel = (ev) => { ev.preventDefault(); closeDlg(); };
    showModalEl(dlg);
    const focusEl = dlg.querySelector(confirmCh ? '[data-act="reset-back"]' : '[data-act="reset-pick"]:not(:disabled)') ||
      dlg.querySelector('[data-act="reset-pick"]') || dlg.querySelector('[data-dlg="cancel"]');
    if (focusEl) { try { focusEl.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ } }
  }

  function openChapterReset() { chapterResetDialog(null); }

  function feedbackDialog() {
    const dlg = $('#modal');
    const zalo = 'https://zalo.me/0925054576';
    dlg.innerHTML = '<div class="dialog-card" role="document">' +
      '<h3 id="modalTitle">Góp ý cho mình qua Zalo</h3>' +
      '<p>Gặp câu hỏi sai, giải thích chưa rõ hay có góp ý gì thêm, bạn nhắn Zalo cho mình nhé. Quét mã QR hoặc bấm nút bên dưới.</p>' +
      '<div class="fb-qr-wrap">' +
        '<img class="fb-qr" src="zalo-qr.png" width="168" height="168" alt="Mã QR Zalo 0925 054 576">' +
        '<div class="fb-info">' +
          '<span class="fb-kicker">Zalo · Lê Công Tường</span>' +
          '<a class="fb-phone" href="' + zalo + '" target="_blank" rel="noopener noreferrer">0925 054 576</a>' +
          '<p class="fb-desc">Mở Zalo, quét mã QR hoặc bấm số điện thoại để nhắn trực tiếp.</p>' +
        '</div>' +
      '</div>' +
      '<div class="dialog-actions">' +
        '<button type="button" class="btn btn-glass" data-dlg="cancel">Đóng</button>' +
        '<a class="btn btn-primary" href="' + zalo + '" target="_blank" rel="noopener noreferrer">' + IC.chat + ' Nhắn Zalo ngay</a>' +
      '</div>' +
    '</div>';
    const closeDlg = () => closeModalEl(dlg);
    dlg.oncancel = (ev) => { ev.preventDefault(); closeDlg(); };
    const cancel = dlg.querySelector('[data-dlg="cancel"]');
    if (cancel) cancel.addEventListener('click', closeDlg);
    showModalEl(dlg);
    if (cancel) { try { cancel.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ } }
  }

  function profileDialog() {
    const dlg = $('#modal');
    const p = state.profile || { name: '', klass: '' };
    dlg.innerHTML = '<div class="dialog-card" role="document">' +
      '<h3 id="modalTitle">Thông tin người học</h3>' +
      '<p>Cập nhật tên và lớp hiển thị trên thanh bên, hoặc xóa thông tin đã lưu.</p>' +
      '<form class="save-form dlg-form" data-form="edit-profile" novalidate>' +
        '<div class="field" data-field="name"><label for="dlgName">Tên của bạn</label>' +
          '<input id="dlgName" name="name" type="text" maxlength="40" value="' + esc(p.name) + '" placeholder="Ví dụ: Lê Công Tường">' +
          '<span class="field-err">Bạn nhập tên giúp mình nhé.</span></div>' +
        '<div class="field" data-field="klass"><label for="dlgKlass">Lớp</label>' +
          '<input id="dlgKlass" name="klass" type="text" maxlength="30" value="' + esc(p.klass) + '" placeholder="Ví dụ: K48B">' +
          '<span class="field-err">Bạn nhập lớp giúp mình nhé.</span></div>' +
        '<div class="dialog-actions dlg-actions-wide">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-dlg="clear">Xóa thông tin</button>' +
          '<div class="dlg-actions-right">' +
            '<button type="button" class="btn btn-glass" data-dlg="cancel">Đóng</button>' +
            '<button type="submit" class="btn btn-primary">Lưu</button>' +
          '</div>' +
        '</div>' +
      '</form>' +
    '</div>';
    const closeDlg = () => {
      try {
        if (dlg.open && typeof dlg.close === 'function') dlg.close();
        else dlg.removeAttribute('open');
      } catch (e) { /* bỏ qua */ }
      dlg.oncancel = null;
    };
    dlg.oncancel = (ev) => { ev.preventDefault(); closeDlg(); };
    dlg.querySelector('[data-dlg="cancel"]').addEventListener('click', closeDlg);
    dlg.querySelector('[data-dlg="clear"]').addEventListener('click', () => {
      state.profile = null;
      store.del(K.profile);
      renderProfileUi();
      closeDlg();
      showToast('Đã xóa thông tin đã lưu.');
    });
    dlg.querySelector('form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const form = ev.currentTarget;
      const nameEl = form.querySelector('[name="name"]');
      const klassEl = form.querySelector('[name="klass"]');
      const name = String(nameEl.value || '').trim().replace(/\s+/g, ' ');
      const klass = String(klassEl.value || '').trim().replace(/\s+/g, ' ');
      if (!name) { form.querySelector('[data-field="name"]').classList.add('is-error'); nameEl.focus(); return; }
      if (!klass) { form.querySelector('[data-field="klass"]').classList.add('is-error'); klassEl.focus(); return; }
      state.profile = { name: name.slice(0, 40), klass: klass.slice(0, 30), savedAt: Date.now() };
      store.set(K.profile, state.profile);
      renderProfileUi();
      closeDlg();
      showToast('Đã cập nhật thông tin!');
    });
    try {
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    } catch (e) { dlg.setAttribute('open', ''); }
    const inp = $('#dlgName');
    if (inp) { try { inp.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ } }
  }

  /* ------------------------------------------------------------------------
     Học theo chương: thẻ câu hỏi
     ------------------------------------------------------------------------ */
  function cardStateHtml(q) {
    const solved = !!state.progress.solved[q.id];
    const wrong = state.progress.wrong[q.id] || [];
    if (solved) return IC.check + '<span>Đã đúng</span>';
    if (wrong.length) return '<span>Thử lại nhé</span>';
    return '<span>Chưa làm</span>';
  }

  function optButtonHtml(q, i, solved, wrongList) {
    const isCorrectShown = solved && i === q.correct;
    const isWrong = wrongList.indexOf(i) !== -1;
    let cls = 'opt';
    if (isCorrectShown) cls += ' is-correct';
    else if (isWrong) cls += ' is-wrong';
    const disabled = solved || isWrong;
    return '<button type="button" class="' + cls + '" data-act="pick-study" data-opt="' + i + '"' +
      ' aria-label="Phương án ' + LETTERS[i] + ': ' + esc(q.options[i]) + '"' + (disabled ? ' disabled' : '') + '>' +
      '<span class="opt-key" aria-hidden="true">' + LETTERS[i] + '</span>' +
      '<span class="opt-text">' + esc(q.options[i]) + '</span>' +
      '<span class="opt-mark" aria-hidden="true"><span class="mark-x">' + IC.x + '</span><span class="mark-v">' + IC.check + '</span></span>' +
    '</button>';
  }

  function cardHtml(q) {
    const idx = q._i;
    const solved = !!state.progress.solved[q.id];
    const wrong = state.progress.wrong[q.id] || [];
    let cls = 'q-card';
    if (solved) cls += ' is-solved';
    else if (wrong.length) cls += ' has-wrong';
    const opts = q.options.map((_, i) => optButtonHtml(q, i, solved, wrong)).join('');
    return '<article class="' + cls + '" id="q-' + q.id + '" data-qid="' + q.id + '" data-idx="' + idx + '">' +
      '<div class="q-top">' +
        '<span class="q-num">Câu ' + (idx + 1) + '</span>' +
        '<span class="q-part" data-part="' + q.partIdx + '" title="' + esc(q.source) + '">' + esc(q.part) + '</span>' +
        '<span class="q-state">' + cardStateHtml(q) + '</span>' +
      '</div>' +
      '<p class="q-stem">' + esc(q.stem) + '</p>' +
      '<div class="q-opts" role="group" aria-label="Phương án trả lời câu ' + (idx + 1) + '">' + opts + '</div>' +
    '</article>';
  }

  function renderChapters() {
    const byCh = new Map(CHAPTERS.map(c => [c.n, []]));
    DATA.forEach(q => { if (byCh.has(q.chapter)) byCh.get(q.chapter).push(q); });
    chaptersEl.innerHTML = CHAPTERS.map(c => {
      const list = byCh.get(c.n);
      return '<section class="chapter" id="chuong-' + c.n + '" data-chapter="' + c.n + '" style="' + chapterStyle(c) + '" aria-labelledby="chTitle-' + c.n + '">' +
        '<header class="chapter-head">' +
          '<div class="chapter-badge" aria-hidden="true"><small>Chương</small><b>' + c.n + '</b></div>' +
          '<div class="chapter-info">' +
            '<span class="chapter-kicker">Chương ' + c.n + ' · ' + list.length + ' câu hỏi</span>' +
            '<h2 id="chTitle-' + c.n + '">' + esc(c.name) + '</h2>' +
            '<p class="chapter-desc">' + esc(c.desc) + '</p>' +
          '</div>' +
          '<div class="chapter-progress" aria-hidden="true">' +
            '<strong id="chProg-' + c.n + '">0/' + list.length + '</strong>' +
            '<span>câu đã đúng</span>' +
            '<div class="mini-track"><i id="chBar-' + c.n + '"></i></div>' +
          '</div>' +
        '</header>' +
        '<div class="q-list">' + list.map(cardHtml).join('') + '</div>' +
      '</section>';
    }).join('');
  }

  function persistProgress() { store.set(K.progress, state.progress); }

  function updateStateChip(card, qid) {
    const chip = card.querySelector('.q-state');
    if (!chip) return;
    const solved = !!state.progress.solved[qid];
    const wrong = state.progress.wrong[qid] || [];
    chip.innerHTML = solved ? IC.check + '<span>Đã đúng</span>' : (wrong.length ? '<span>Thử lại nhé</span>' : '<span>Chưa làm</span>');
  }

  function onStudyPick(btn) {
    const card = btn.closest('.q-card');
    if (!card) return;
    const qid = card.dataset.qid;
    const q = qById.get(qid);
    if (!q || state.progress.solved[qid] || btn.disabled) return;
    const opt = Number(btn.dataset.opt);
    if (!Number.isInteger(opt) || opt < 0 || opt > 3) return;
    if (!state.progress.last) state.progress.last = {};
    state.progress.last[q.chapter] = qid;

    if (opt === q.correct) {
      state.progress.solved[qid] = { picked: opt, at: Date.now() };
      persistProgress();
      card.classList.remove('has-wrong', 'q-flash');
      card.classList.add('is-solved');
      $$('.opt', card).forEach((b, i) => {
        b.disabled = true;
        if (i === q.correct) { b.classList.add('is-correct'); b.classList.remove('is-wrong'); }
      });
      updateStateChip(card, qid);
      updateProgressUi();
    } else {
      const wl = state.progress.wrong[qid] || (state.progress.wrong[qid] = []);
      if (wl.indexOf(opt) === -1) wl.push(opt);
      persistProgress();
      btn.classList.add('is-wrong');
      btn.disabled = true;
      card.classList.add('has-wrong');
      updateStateChip(card, qid);
      updateStudyToolCounts();
      showToast('Chưa đúng — thử một phương án khác nhé!');
    }
  }

  /* ------------------------------------------------------------------------
     Toast + hộp thoại xác nhận
     ------------------------------------------------------------------------ */
  let toastTimer = 0;
  function showToast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => t.classList.remove('is-show'), 2000);
  }

  function confirmDialog(opts) {
    const dlg = $('#modal');
    return new Promise(resolve => {
      const title = opts.title || 'Xác nhận';
      const text = opts.text || '';
      const confirmText = opts.confirmText || 'Đồng ý';
      const cancelText = opts.cancelText || 'Hủy';
      dlg.innerHTML = '<div class="dialog-card" role="document">' +
        '<h3 id="modalTitle">' + esc(title) + '</h3>' +
        '<p>' + esc(text) + '</p>' +
        '<div class="dialog-actions">' +
          '<button type="button" class="btn btn-glass" data-dlg="cancel">' + esc(cancelText) + '</button>' +
          '<button type="button" class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" data-dlg="ok">' + esc(confirmText) + '</button>' +
        '</div>' +
      '</div>';
      let settled = false;
      function finish(val) {
        if (settled) return;
        settled = true;
        try {
          if (dlg.open && typeof dlg.close === 'function') dlg.close();
          else dlg.removeAttribute('open');
        } catch (e) { /* bỏ qua */ }
        dlg.oncancel = null;
        resolve(val);
      }
      dlg.oncancel = (ev) => { ev.preventDefault(); finish(false); };
      dlg.querySelector('[data-dlg="ok"]').addEventListener('click', () => finish(true));
      dlg.querySelector('[data-dlg="cancel"]').addEventListener('click', () => finish(false));
      try {
        if (typeof dlg.showModal === 'function') dlg.showModal();
        else dlg.setAttribute('open', '');
      } catch (e) { dlg.setAttribute('open', ''); }
      const ok = dlg.querySelector('[data-dlg="ok"]');
      if (ok) { try { ok.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ } }
    });
  }

  /* ------------------------------------------------------------------------
     Thi thử: khu vực chọn phạm vi (trong trang học)
     ------------------------------------------------------------------------ */
  function renderSetup() {
    if (!setupEl) return;
    const sel = state.scope;
    const ex = state.exam && Date.now() < state.exam.endAt ? state.exam : null;
    const r = state.result;
    let resume = '';
    if (ex) {
      const answered = ex.answers.filter(a => a >= 0).length;
      resume = '<div class="resume-card" role="status">' +
        '<span class="resume-ico" aria-hidden="true">' + IC.clock + '</span>' +
        '<div class="resume-info"><strong>Bạn đang có bài thi làm dở</strong>' +
        '<small>' + esc(scopeLongLabel(ex.scopeKey)) + ' · đã làm ' + answered + '/' + QUIZ_LEN + ' câu · còn <b data-resume-time>' + fmtTime(ex.endAt - Date.now()) + '</b></small></div>' +
        '<div class="resume-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-act="resume-exam">' + IC.play + ' Tiếp tục làm bài</button>' +
          '<button type="button" class="btn btn-glass btn-sm" data-act="discard-exam">Hủy bài</button>' +
        '</div>' +
      '</div>';
    } else if (r) {
      const when = new Date(r.submittedAt).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
      resume = '<div class="resume-card resume-card--done" role="status">' +
        '<span class="resume-ico" aria-hidden="true">' + IC.checkLg + '</span>' +
        '<div class="resume-info"><strong>Bài thi gần nhất: ' + r.correct + '/' + r.total + ' câu đúng</strong>' +
        '<small>' + esc(r.title) + ' · ' + when + '</small></div>' +
        '<div class="resume-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-act="view-result">Xem lại kết quả</button>' +
        '</div>' +
      '</div>';
    }

    const chaptersGrid = CHAPTERS.map(c => {
      const on = sel === 'c' + c.n;
      return '<button type="button" class="scope scope--chapter' + (on ? ' is-selected' : '') + '" data-act="scope" data-scope="c' + c.n + '" aria-pressed="' + on + '">' +
        '<span class="scope-radio" aria-hidden="true"></span>' +
        '<span class="scope-num" aria-hidden="true" style="--ch-a:' + c.a + ';--ch-b:' + c.b + ';--ch-shadow:' + c.shadow + '">' + c.n + '</span>' +
        '<span class="scope-body"><strong>Chương ' + c.n + ' <em>· ' + chTotal[c.n] + ' câu</em></strong><small>' + esc(c.short) + '</small></span>' +
      '</button>';
    }).join('');
    const onRandom = sel === 'random';

    setupEl.innerHTML = '<div class="test-panel">' +
      '<div class="test-head">' +
        '<div class="test-emblem" aria-hidden="true">' + IC.clock + '</div>' +
        '<div class="test-copy">' +
          '<span class="kicker kicker--amber">Thi thử · 40 câu · 60 phút</span>' +
          '<h2>Thi thử như thi thật</h2>' +
          '<p>Chọn phạm vi đề, đồng hồ 60 phút sẽ chạy ngay khi bắt đầu. Hết giờ hệ thống tự nộp bài và chấm điểm, kèm lời giải từng câu.</p>' +
        '</div>' +
      '</div>' +
      resume +
      '<div class="scope-grid" role="group" aria-label="Chọn phạm vi đề thi">' +
        '<button type="button" class="scope scope--random' + (onRandom ? ' is-selected' : '') + '" data-act="scope" data-scope="random" aria-pressed="' + onRandom + '">' +
          '<span class="scope-radio" aria-hidden="true"></span>' +
          '<span class="scope-ico" aria-hidden="true">' + IC.shuffle + '</span>' +
          '<span class="scope-body"><strong>Đề ngẫu nhiên</strong><small>Rút 40 câu ngẫu nhiên từ toàn bộ ' + TOTAL + ' câu — giống đề thi thật nhất</small></span>' +
          '<span class="scope-tag">Đề xuất</span>' +
        '</button>' +
        chaptersGrid +
      '</div>' +
      '<div class="test-actions">' +
        '<button type="button" class="btn btn-primary btn-lg" data-act="start-exam">' + IC.play + ' <span id="startExamLabel">Bắt đầu làm bài · ' + esc(scopeLabel(sel)) + '</span></button>' +
        '<span class="test-note">Đề gồm 40 câu · làm trong 60 phút · đổi đáp án thoải mái trước khi nộp</span>' +
      '</div>' +
    '</div>';
  }

  function onScope(btn) {
    const key = btn.dataset.scope;
    if (key !== 'random' && !/^c[1-6]$/.test(key)) return;
    state.scope = key;
    store.set(K.scope, key);
    const wrap = btn.closest('.scope-grid');
    if (!wrap) return;
    $$('.scope', wrap).forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const lbl = $('#startExamLabel');
    if (lbl) lbl.textContent = 'Bắt đầu làm bài · ' + scopeLabel(key);
  }

  function flashPanel() {
    const panel = $('.test-panel', setupEl);
    if (!panel) return;
    panel.classList.remove('q-flash');
    void panel.offsetWidth;
    panel.classList.add('q-flash');
    window.setTimeout(() => panel.classList.remove('q-flash'), 1700);
  }

  /* ------------------------------------------------------------------------
     Đề thi: tạo đề, làm bài
     ------------------------------------------------------------------------ */
  function shuffleArr(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function makeExam(scopeKey) {
    const pool = DATA.filter(q => scopeKey === 'random' ? true : q.chapter === +scopeKey.slice(1));
    shuffleArr(pool);
    const chosen = pool.slice(0, QUIZ_LEN);
    const now = Date.now();
    return {
      id: now.toString(36) + Math.floor(Math.random() * 1e6).toString(36),
      scopeKey: scopeKey,
      title: examTitle(scopeKey),
      qids: chosen.map(q => q.id),
      orders: chosen.map(() => shuffleArr([0, 1, 2, 3])),
      answers: new Array(QUIZ_LEN).fill(-1),
      cur: 0,
      startedAt: now,
      endAt: now + EXAM_MS
    };
  }

  async function onStartExam() {
    if (state.exam) {
      const ok = await confirmDialog({
        title: 'Bắt đầu đề mới?',
        text: 'Bạn đang có bài thi làm dở. Bắt đầu đề mới sẽ hủy bài thi cũ và tính lại 60 phút từ đầu.',
        confirmText: 'Bắt đầu đề mới',
        cancelText: 'Quay lại'
      });
      if (!ok) return;
    }
    const ex = makeExam(state.scope);
    state.exam = ex;
    store.set(K.exam, ex);
    state.resultUi = null;
    store.del(K.resultUi);
    state.draft = null;
    enterExamView();
    showToast('Đã bắt đầu tính giờ 60 phút — chúc bạn làm bài tốt!');
  }

  function enterExamView() {
    const ex = state.exam;
    if (!ex) { goStudyAt(null); return; }
    if (Date.now() >= ex.endAt) { finishExam(true); return; }
    state.view = 'exam';
    store.set(K.view, 'exam');
    studyView.hidden = true;
    testView.hidden = false;
    renderExamView();
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActive('test');
    updateReadbar();
  }

  function onResumeExam() {
    if (!state.exam) { renderSetup(); return; }
    enterExamView();
  }

  async function onDiscardExam() {
    const ok = await confirmDialog({
      title: 'Hủy bài thi đang làm?',
      text: 'Bài thi hiện tại sẽ bị hủy và không được tính điểm. Bạn có chắc không?',
      confirmText: 'Hủy bài thi',
      cancelText: 'Giữ lại',
      danger: true
    });
    if (!ok) return;
    state.exam = null;
    store.del(K.exam);
    renderSetup();
    showToast('Đã hủy bài thi đang làm.');
  }

  function timerClass(rem) {
    if (rem <= 2 * 60 * 1000) return ' is-danger';
    if (rem <= 10 * 60 * 1000) return ' is-warn';
    return '';
  }

  function renderExamView() {
    const ex = state.exam;
    if (!ex) { goStudyAt(null); return; }
    const cur = clamp(ex.cur | 0, 0, QUIZ_LEN - 1);
    const q = qById.get(ex.qids[cur]);
    if (!q) { goStudyAt(null); return; }
    const order = ex.orders[cur];
    const picked = ex.answers[cur];
    const answered = ex.answers.filter(a => a >= 0).length;
    const rem = ex.endAt - Date.now();

    const optsHtml = order.map((orig, disp) => {
      const on = picked === disp;
      return '<button type="button" class="exam-opt' + (on ? ' is-picked' : '') + '" data-act="pick" data-opt="' + disp + '" aria-pressed="' + on + '">' +
        '<span class="opt-key" aria-hidden="true">' + LETTERS[disp] + '</span>' +
        '<span class="opt-text">' + esc(q.options[orig]) + '</span>' +
        '<span class="opt-pick" aria-hidden="true">' + IC.checkLg + '</span>' +
      '</button>';
    }).join('');

    const pal = ex.answers.map((a, i) => {
      let cls = 'pal-btn';
      if (a >= 0) cls += ' is-answered';
      if (i === cur) cls += ' is-cur';
      return '<button type="button" class="' + cls + '" data-act="goto" data-i="' + i + '" aria-label="Câu ' + (i + 1) + (a >= 0 ? ', đã trả lời' : ', chưa trả lời') + '"' + (i === cur ? ' aria-current="true"' : '') + '>' + (i + 1) + '</button>';
    }).join('');

    const isLast = cur === QUIZ_LEN - 1;
    testView.innerHTML = '<div class="exam">' +
      '<div class="exam-bar">' +
        '<div class="exam-bar-info">' +
          '<span class="exam-bar-ico" aria-hidden="true">' + IC.clock + '</span>' +
          '<div class="exam-bar-txt"><strong>' + esc(ex.title || examTitle(ex.scopeKey)) + '</strong>' +
          '<small>Thi thử 40 câu · 60 phút · Đã trả lời <b id="examAnsweredBar">' + answered + '/' + QUIZ_LEN + '</b> câu</small></div>' +
        '</div>' +
        '<div class="timer' + timerClass(rem) + '" id="examTimer" role="timer" aria-label="Thời gian còn lại">' + IC.clock + '<span id="examTimerText">' + fmtTime(rem) + '</span></div>' +
        '<div class="exam-bar-acts">' +
          '<button type="button" class="btn btn-glass btn-sm" data-act="pause-exam">Tạm thoát</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-act="submit-exam">Nộp bài</button>' +
        '</div>' +
      '</div>' +
      '<div class="exam-grid">' +
        '<section class="exam-card" aria-label="Câu hỏi ' + (cur + 1) + ' trên ' + QUIZ_LEN + '">' +
          '<div class="exam-meta">' +
            '<span class="exam-cnum">Câu ' + (cur + 1) + ' / ' + QUIZ_LEN + '</span>' +
            '<span class="q-part" data-part="' + q.partIdx + '" title="' + esc(q.source) + '">' + esc(q.part) + '</span>' +
          '</div>' +
          '<h2 class="exam-stem" tabindex="-1">' + esc(q.stem) + '</h2>' +
          '<div class="exam-opts" role="group" aria-label="Chọn đáp án">' + optsHtml + '</div>' +
          '<div class="exam-nav">' +
            '<button type="button" class="btn btn-glass" data-act="prev"' + (cur === 0 ? ' disabled' : '') + '>' + IC.arrowL + ' Câu trước</button>' +
            '<span class="exam-nav-mid">Câu <b>' + (cur + 1) + '</b> / ' + QUIZ_LEN + '</span>' +
            (isLast
              ? '<button type="button" class="btn btn-primary" data-act="submit-exam">Nộp bài ' + IC.arrowR + '</button>'
              : '<button type="button" class="btn btn-primary" data-act="next">Câu sau ' + IC.arrowR + '</button>') +
          '</div>' +
        '</section>' +
        '<aside class="exam-side" aria-label="Bảng chọn câu">' +
          '<div class="pal-title"><span>Bảng câu hỏi</span><b id="examAnsweredPal">' + answered + '/' + QUIZ_LEN + ' đã làm</b></div>' +
          '<div class="palette">' + pal + '</div>' +
          '<div class="pal-legend">' +
            '<span><i class="pal-dot pal-dot--answered"></i> Đã trả lời</span>' +
            '<span><i class="pal-dot"></i> Chưa trả lời</span>' +
            '<span><i class="pal-dot pal-dot--cur"></i> Đang xem</span>' +
          '</div>' +
          '<button type="button" class="btn btn-primary" data-act="submit-exam">Nộp bài &amp; xem kết quả</button>' +
          '<p class="pal-note">Hết giờ hệ thống sẽ tự nộp bài. Bạn có thể thay đổi đáp án trước khi nộp.</p>' +
        '</aside>' +
      '</div>' +
    '</div>';

    // Giữ nút câu hiện tại trong tầm nhìn của dải palette ngang (mobile)
    const palEl = $('.palette', testView);
    if (palEl && palEl.scrollWidth > palEl.clientWidth + 2) {
      const b = $('.is-cur', palEl);
      if (b) palEl.scrollLeft = Math.max(0, b.offsetLeft - (palEl.clientWidth - b.offsetWidth) / 2);
    }
  }

  function focusExamStem() {
    const stem = $('.exam-stem', testView);
    if (stem) { try { stem.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ } }
  }

  function scrollExamTop() {
    window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
  }

  function onExamPick(disp, btn) {
    const ex = state.exam;
    if (!ex || state.view !== 'exam') return;
    if (!Number.isInteger(disp) || disp < 0 || disp > 3) return;
    const cur = clamp(ex.cur | 0, 0, QUIZ_LEN - 1);
    if (ex.answers[cur] === disp) return;
    ex.answers[cur] = disp;
    store.set(K.exam, ex);
    const card = btn.closest('.exam-card');
    if (card) {
      $$('.exam-opt', card).forEach(b => {
        const on = Number(b.dataset.opt) === disp;
        b.classList.toggle('is-picked', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    const pb = $('.pal-btn[data-i="' + cur + '"]', testView);
    if (pb) {
      pb.classList.add('is-answered');
      pb.setAttribute('aria-label', 'Câu ' + (cur + 1) + ', đã trả lời');
    }
    const answered = ex.answers.filter(a => a >= 0).length;
    const c1 = $('#examAnsweredBar'), c2 = $('#examAnsweredPal');
    if (c1) c1.textContent = answered + '/' + QUIZ_LEN;
    if (c2) c2.textContent = answered + '/' + QUIZ_LEN + ' đã làm';
  }

  function onExamMove(delta) {
    const ex = state.exam;
    if (!ex) return;
    const next = (ex.cur | 0) + delta;
    if (next < 0 || next >= QUIZ_LEN) return;
    ex.cur = next;
    store.set(K.exam, ex);
    renderExamView();
    focusExamStem();
    scrollExamTop();
  }

  function onExamGoto(i) {
    const ex = state.exam;
    if (!ex || !Number.isInteger(i) || i < 0 || i >= QUIZ_LEN) return;
    if ((ex.cur | 0) === i) return;
    ex.cur = i;
    store.set(K.exam, ex);
    renderExamView();
    focusExamStem();
    scrollExamTop();
  }

  async function onPauseExam() {
    if (!state.exam || state.view !== 'exam') return;
    const ok = await confirmDialog({
      title: 'Tạm thoát khỏi bài thi?',
      text: 'Bài thi và đồng hồ vẫn được giữ nguyên. Bạn có thể bấm “Tiếp tục làm bài” ở mục Thi thử trước khi hết giờ.',
      confirmText: 'Tạm thoát',
      cancelText: 'Ở lại làm bài'
    });
    if (!ok) return;
    goStudyAt('test');
  }

  async function onSubmitExam() {
    const ex = state.exam;
    if (!ex) return;
    const blank = ex.answers.filter(a => a < 0).length;
    const ok = await confirmDialog({
      title: 'Nộp bài thi?',
      text: blank > 0
        ? 'Bạn còn ' + blank + ' câu chưa trả lời. Nộp bài ngay bây giờ?'
        : 'Bạn đã trả lời đủ ' + QUIZ_LEN + ' câu. Nộp bài để xem kết quả nhé?',
      confirmText: 'Nộp bài',
      cancelText: 'Làm tiếp'
    });
    if (ok) finishExam(false);
  }

  /* ------------------------------------------------------------------------
     Kết thúc bài thi + kết quả
     ------------------------------------------------------------------------ */
  function finishExam(timedOut, opts) {
    opts = opts || {};
    const ex = state.exam;
    if (!ex || state.submitting) return;
    state.submitting = true;
    const openResult = opts.openResult !== false;
    const now = Date.now();
    let correct = 0, wrong = 0, blank = 0;
    const items = ex.qids.map((qid, i) => {
      const q = qById.get(qid);
      const order = ex.orders[i];
      const pickedDisp = ex.answers[i];
      const picked = (pickedDisp >= 0 && pickedDisp <= 3) ? order[pickedDisp] : -1;
      let status = 'blank';
      if (picked >= 0) {
        if (picked === q.correct) { correct++; status = 'ok'; }
        else { wrong++; status = 'bad'; }
      } else blank++;
      return { qid: qid, picked: picked, status: status, order: order.slice() };
    });
    const endRef = timedOut ? Math.min(now, ex.endAt) : Math.min(now, ex.endAt);
    const elapsedMs = clamp(endRef - ex.startedAt, 0, EXAM_MS);
    const result = {
      id: ex.id,
      scopeKey: ex.scopeKey,
      title: ex.title || examTitle(ex.scopeKey),
      total: QUIZ_LEN,
      correct: correct, wrong: wrong, blank: blank,
      timedOut: !!timedOut,
      startedAt: ex.startedAt,
      submittedAt: now,
      elapsedMs: elapsedMs,
      items: items
    };
    state.result = result;
    state.exam = null;
    state.resultUi = { resultId: result.id, saveChoice: null, saved: false, satisfied: null };
    state.draft = null;
    store.set(K.result, result);
    store.set(K.resultUi, state.resultUi);
    store.del(K.exam);
    state.submitting = false;

    if (openResult) {
      state.view = 'result';
      store.set(K.view, 'result');
      studyView.hidden = true;
      testView.hidden = false;
      renderResultView();
      window.scrollTo({ top: 0, behavior: 'instant' });
      setActive('test');
      updateReadbar();
      if (timedOut) showToast('Hết giờ! Bài thi đã được nộp tự động.');
    } else {
      renderSetup();
    }
  }

  function showResultView() {
    if (!state.result) return;
    state.view = 'result';
    store.set(K.view, 'result');
    studyView.hidden = true;
    testView.hidden = false;
    renderResultView();
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActive('test');
    updateReadbar();
  }

  function revItemHtml(it, i, open) {
    const q = qById.get(it.qid);
    if (!q) return '';
    const cls = it.status === 'ok' ? ' is-ok' : (it.status === 'bad' ? ' is-bad' : ' is-blank');
    const tag = it.status === 'ok' ? 'Đúng' : (it.status === 'bad' ? 'Sai' : 'Bỏ trống');
    const order = it.order;
    const pickedDisp = it.picked >= 0 ? order.indexOf(it.picked) : -1;
    const tagFull = it.status === 'blank' ? 'Bỏ trống' : tag + (pickedDisp >= 0 ? ' · chọn ' + LETTERS[pickedDisp] : '');
    const opts = order.map((orig, d) => {
      const isCorr = orig === q.correct;
      const isPicked = orig === it.picked;
      let ocl = 'rev-opt';
      if (isCorr) ocl += ' is-correct';
      else if (isPicked) ocl += ' is-picked-wrong';
      let who = '';
      if (isCorr) who = isPicked ? 'Bạn chọn ✓' : 'Đáp án đúng';
      else if (isPicked) who = 'Bạn chọn';
      return '<div class="' + ocl + '"><span class="k">' + LETTERS[d] + '</span><span class="txt">' + esc(q.options[orig]) + '</span>' +
        (who ? '<span class="who">' + who + '</span>' : '') + '</div>';
    }).join('');
    return '<details class="rev-item' + cls + '"' + (open ? ' open' : '') + '>' +
      '<summary>' +
        '<span class="rev-badge" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="rev-snip">' + esc(q.stem) + '</span>' +
        '<span class="rev-tag">' + esc(tagFull) + '</span>' +
        IC.chevDown +
      '</summary>' +
      '<div class="rev-body">' +
        '<span class="rev-source">' + esc(q.source) + ' · Chương ' + q.chapter + '</span>' +
        '<p class="rev-stem">' + esc(q.stem) + '</p>' +
        '<div class="rev-opts">' + opts + '</div>' +
        '<div class="rev-explain"><b>Giải thích</b><p>' + esc(q.explain) + '</p></div>' +
        qaSymbolsHtml(q, 'rev-symbols') +
      '</div>' +
    '</details>';
  }

  function renderResultView() {
    const r = state.result;
    if (!r) { goStudyAt(null); return; }
    if (!state.resultUi || state.resultUi.resultId !== r.id) {
      state.resultUi = { resultId: r.id, saveChoice: null, saved: false, satisfied: null };
      store.set(K.resultUi, state.resultUi);
    }
    state.view = 'result';
    studyView.hidden = true;
    testView.hidden = false;

    const pct = Math.round(r.correct / r.total * 100);
    const score10 = (r.correct / r.total * 10).toFixed(1);
    const ringCls = pct >= 80 ? '' : (pct >= 50 ? ' mid' : ' low');
    let fb;
    if (pct >= 90) fb = { title: 'Xuất sắc! Bạn nắm bài rất chắc.', sub: 'Cứ giữ phong độ này nhé — thử thêm đề ngẫu nhiên để kiểm tra toàn bộ kiến thức.' };
    else if (pct >= 75) fb = { title: 'Rất tốt! Chỉ còn vài chỗ nhỏ.', sub: 'Xem lại các câu sai bên dưới, ghi nhớ giải thích là bạn sẵn sàng cho bài thi thật.' };
    else if (pct >= 50) fb = { title: 'Ổn rồi! Cần chắc tay thêm một chút.', sub: 'Đọc kỹ phần giải thích các câu sai rồi luyện lại một đề nữa nhé.' };
    else fb = { title: 'Đừng lo, ôn lại là chắc tay ngay!', sub: 'Xem lại giải thích từng câu và học theo chương để củng cố nền tảng trước khi thi lại.' };

    const d = new Date(r.submittedAt);
    const dateStr = d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const firstBad = r.items.findIndex(it => it.status !== 'ok');
    state.reviewFilter = 'all';
    const reviewHtml = r.items.map((it, i) => revItemHtml(it, i, i === firstBad)).join('');

    testView.innerHTML = '<div class="result">' +
      '<section class="result-hero" aria-label="Kết quả bài thi">' +
        '<div class="result-top">' +
          '<div class="score-ring' + ringCls + '" style="--p:' + pct + '" role="img" aria-label="Điểm ' + score10 + ' trên 10, đúng ' + r.correct + ' trên ' + r.total + ' câu">' +
            '<div class="score-in"><span class="score-val">' + score10 + '</span><span class="score-lbl">điểm / 10</span></div>' +
          '</div>' +
          '<div class="result-info">' +
            '<span class="result-kicker">Kết quả thi thử</span>' +
            '<h1>' + esc(fb.title) + '</h1>' +
            '<p class="result-sub">' + esc(fb.sub) + '</p>' +
            '<div class="result-chips">' +
              '<span class="chip">' + esc(r.title) + '</span>' +
              '<span class="chip">Đúng <b>' + r.correct + '/' + r.total + '</b> câu</span>' +
              '<span class="chip">Ngày thi <b>' + dateStr + '</b></span>' +
              (r.timedOut ? '<span class="chip chip--warn"><b>Hết giờ</b> · tự động nộp</span>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="res-stats">' +
          '<button type="button" class="res-stat res-stat--ok res-stat--link" data-act="rev-jump" data-filter="ok" aria-controls="revList"' + (r.correct === 0 ? ' disabled' : '') + ' aria-label="Xem lại ' + r.correct + ' câu đúng">' +
            '<strong>' + r.correct + '</strong>' +
            '<span>Câu đúng' + (r.correct ? ' <em class="res-stat-hint">Xem lại →</em>' : '') + '</span>' +
          '</button>' +
          '<button type="button" class="res-stat res-stat--bad res-stat--link" data-act="rev-jump" data-filter="bad" aria-controls="revList"' + (r.wrong === 0 ? ' disabled' : '') + ' aria-label="Xem lại ' + r.wrong + ' câu sai">' +
            '<strong>' + r.wrong + '</strong>' +
            '<span>Câu sai' + (r.wrong ? ' <em class="res-stat-hint">Xem lại →</em>' : '') + '</span>' +
          '</button>' +
          '<div class="res-stat res-stat--blank"><strong>' + r.blank + '</strong><span>Bỏ trống</span></div>' +
          '<div class="res-stat res-stat--time"><strong>' + fmtTime(r.elapsedMs) + '</strong><span>Thời gian làm</span></div>' +
        '</div>' +
        '<div class="result-actions">' +
          '<button type="button" class="btn btn-primary" data-act="new-exam">' + IC.play + ' Thi đề mới</button>' +
          '<button type="button" class="btn btn-glass" data-act="back-study">' + IC.back + ' Về học tiếp</button>' +
        '</div>' +
      '</section>' +
      '<div id="postTestWrap">' + renderPostTest() + '</div>' +
      '<section class="review" aria-labelledby="reviewTitle">' +
        '<div class="review-head">' +
          '<div><h2 id="reviewTitle">Xem lại bài làm</h2><p>Bấm vào “Câu đúng” hoặc “Câu sai” phía trên để lọc nhanh, hoặc bấm từng câu để xem đáp án đúng và giải thích</p></div>' +
          '<div class="review-tools">' +
            '<div class="filter-pills" role="group" aria-label="Lọc câu xem lại">' +
              '<button type="button" class="filter-pill is-active" data-act="rev-filter" data-filter="all" aria-pressed="true">Tất cả <b>' + r.total + '</b></button>' +
              '<button type="button" class="filter-pill" data-act="rev-filter" data-filter="bad" aria-pressed="false"' + (r.wrong === 0 ? ' disabled' : '') + '>Sai <b>' + r.wrong + '</b></button>' +
              '<button type="button" class="filter-pill" data-act="rev-filter" data-filter="blank" aria-pressed="false"' + (r.blank === 0 ? ' disabled' : '') + '>Bỏ trống <b>' + r.blank + '</b></button>' +
              '<button type="button" class="filter-pill" data-act="rev-filter" data-filter="ok" aria-pressed="false"' + (r.correct === 0 ? ' disabled' : '') + '>Đúng <b>' + r.correct + '</b></button>' +
            '</div>' +
            '<button type="button" class="btn btn-glass btn-sm" data-act="rev-toggle-all" data-open="0">Mở tất cả</button>' +
          '</div>' +
        '</div>' +
        '<div class="rev-list" id="revList">' + reviewHtml + '</div>' +
      '</section>' +
    '</div>';
  }

  /* ------------------------------------------------------------------------
     Câu hỏi sau khi thi: lưu thông tin + mức độ hài lòng
     ------------------------------------------------------------------------ */
  function renderPostTest() {
    const ui = state.resultUi;
    const r = state.result;
    if (!ui || !r || ui.resultId !== r.id) return '';
    const p = state.profile;
    const saveChoice = ui.saveChoice;
    const saved = !!ui.saved;
    const sat = ui.satisfied;
    const profileHint = (p && saveChoice === null) ? '<p class="pt-hint">Thông tin đã lưu trước đó: <b>' + esc(p.name) + '</b> · <b>' + esc(p.klass) + '</b></p>' : '';

    let saveExtra = '';
    if (saveChoice === 'yes' && !saved) {
      const prefName = state.draft ? state.draft.name : (p ? p.name : '');
      const prefKlass = state.draft ? state.draft.klass : (p ? p.klass : '');
      saveExtra = '<form class="save-form" data-form="save-profile" novalidate>' +
        '<div class="field" data-field="name"><label for="saveName">Tên của bạn</label>' +
          '<input id="saveName" name="name" type="text" maxlength="40" autocomplete="name" placeholder="Ví dụ: Lê Công Tường" value="' + esc(prefName) + '" aria-describedby="errName">' +
          '<span class="field-err" id="errName">Bạn nhập tên giúp mình nhé.</span></div>' +
        '<div class="field" data-field="klass"><label for="saveKlass">Lớp</label>' +
          '<input id="saveKlass" name="klass" type="text" maxlength="30" autocomplete="off" placeholder="Ví dụ: K48B" value="' + esc(prefKlass) + '" aria-describedby="errKlass">' +
          '<span class="field-err" id="errKlass">Bạn nhập lớp giúp mình nhé.</span></div>' +
        '<button type="submit" class="btn btn-primary">' + IC.save + ' Lưu thông tin</button>' +
      '</form>';
    } else if (saved && p) {
      saveExtra = '<div class="pt-saved" role="status">' + IC.saved +
        '<span>Đã lưu: <b>' + esc(p.name) + '</b> · <b>' + esc(p.klass) + '</b>. Lần sau vào web mình sẽ chào bạn!</span></div>';
    }

    let satBlock = '';
    if (saveChoice !== null) {
      const yes = sat === 'yes', no = sat === 'no';
      satBlock = '<div class="pt-block pt-block--small">' +
        '<p class="pt-q pt-q--small">' + IC.chat + ' <span>Bạn thấy thế nào về web này? Hài lòng chứ?</span></p>' +
        '<div class="pt-actions">' +
          '<button type="button" class="btn btn-glass pt-choice' + (yes ? ' is-picked' : '') + '" data-act="satisfied" data-choice="yes" aria-pressed="' + yes + '"' + (sat ? ' disabled' : '') + '>Có</button>' +
          '<button type="button" class="btn btn-glass pt-choice' + (no ? ' is-picked' : '') + '" data-act="satisfied" data-choice="no" aria-pressed="' + no + '"' + (sat ? ' disabled' : '') + '>Không</button>' +
        '</div>' +
        (yes ? '<p class="pt-reply" role="status">Cảm ơn bạn nhiều! Chúc bạn ôn thi thật tốt và đạt kết quả cao 🍀</p>'
          : no ? '<p class="pt-reply is-warm" role="status">Cảm ơn góp ý của bạn! Mình sẽ cố gắng để web dễ học hơn nữa 🙏</p>' : '') +
      '</div>';
    }

    return '<div class="post-test" id="postTest">' +
      '<div class="pt-block">' +
        '<p class="pt-q">' + IC.save + ' <span>Bạn có muốn lưu lại thông tin để lần sau vào học tiếp không?</span></p>' +
        profileHint +
        '<div class="pt-actions">' +
          '<button type="button" class="btn btn-glass pt-choice' + (saveChoice === 'yes' ? ' is-picked' : '') + '" data-act="save-choice" data-choice="yes" aria-pressed="' + (saveChoice === 'yes') + '"' + (saved ? ' disabled' : '') + '>Có</button>' +
          '<button type="button" class="btn btn-glass pt-choice' + (saveChoice === 'no' ? ' is-picked' : '') + '" data-act="save-choice" data-choice="no" aria-pressed="' + (saveChoice === 'no') + '"' + (saved ? ' disabled' : '') + '>Không</button>' +
        '</div>' +
        saveExtra +
      '</div>' +
      satBlock +
    '</div>';
  }

  function refreshPostTest() {
    const wrap = $('#postTestWrap');
    if (wrap) wrap.innerHTML = renderPostTest();
  }

  function setSaveChoice(choice) {
    const ui = state.resultUi;
    if (!ui || ui.saved) return;
    if (choice !== 'yes' && choice !== 'no') return;
    const form = $('.save-form');
    if (form) {
      const n = form.querySelector('[name="name"]');
      const k = form.querySelector('[name="klass"]');
      state.draft = { name: n ? n.value : '', klass: k ? k.value : '' };
    }
    ui.saveChoice = choice;
    store.set(K.resultUi, ui);
    refreshPostTest();
    if (choice === 'yes') {
      const inp = $('#saveName');
      if (inp) { try { inp.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ } }
    }
  }

  function onSaveProfile(form) {
    const ui = state.resultUi;
    if (!ui) return;
    const nameEl = form.querySelector('[name="name"]');
    const klassEl = form.querySelector('[name="klass"]');
    const name = String(nameEl ? nameEl.value : '').trim().replace(/\s+/g, ' ');
    const klass = String(klassEl ? klassEl.value : '').trim().replace(/\s+/g, ' ');
    const nameField = form.querySelector('[data-field="name"]');
    const klassField = form.querySelector('[data-field="klass"]');
    let firstInvalid = null;
    if (!name) { if (nameField) nameField.classList.add('is-error'); if (nameEl) nameEl.setAttribute('aria-invalid', 'true'); firstInvalid = firstInvalid || nameEl; }
    if (!klass) { if (klassField) klassField.classList.add('is-error'); if (klassEl) klassEl.setAttribute('aria-invalid', 'true'); firstInvalid = firstInvalid || klassEl; }
    if (firstInvalid) { try { firstInvalid.focus(); } catch (e) { /* bỏ qua */ } return; }

    state.profile = { name: name.slice(0, 40), klass: klass.slice(0, 30), savedAt: Date.now() };
    store.set(K.profile, state.profile);
    state.draft = null;
    ui.saved = true;
    ui.saveChoice = 'yes';
    store.set(K.resultUi, ui);
    renderProfileUi();
    refreshPostTest();
    showToast('Đã lưu thông tin của bạn!');
  }

  function setSatisfied(choice) {
    const ui = state.resultUi;
    if (!ui || ui.satisfied) return;
    if (choice !== 'yes' && choice !== 'no') return;
    ui.satisfied = choice;
    store.set(K.resultUi, ui);
    store.set(K.feedback, { choice: choice, at: Date.now(), name: state.profile ? state.profile.name : null });
    refreshPostTest();
  }

  /* ------------------------------------------------------------------------
     Điều hướng view + TOC (pill trượt, scroll-spy, auto-scroll mục lục)
     ------------------------------------------------------------------------ */
  function updateReadbar() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? clamp(window.scrollY / max * 100, 0, 100) : 0;
    if (readbarFill) readbarFill.style.width = p.toFixed(2) + '%';
  }

  function movePill(animate, activeEl) {
    if (!activeEl) activeEl = $('.toc-item.is-active', toc);
    if (!activeEl) return;
    if (!animate) pill.classList.add('no-anim');
    pill.style.width = activeEl.offsetWidth + 'px';
    pill.style.height = activeEl.offsetHeight + 'px';
    pill.style.transform = 'translate3d(' + activeEl.offsetLeft + 'px,' + activeEl.offsetTop + 'px,0)';
    pill.classList.add('is-ready');
    if (!animate) { void pill.offsetWidth; pill.classList.remove('no-anim'); }
  }

  function revealTocItem(el, smooth) {
    if (!el) return;
    const behavior = smooth && !reduceMotion() ? 'smooth' : 'auto';
    if (isCompact()) {
      const max = toc.scrollWidth - toc.clientWidth;
      if (max <= 2) return;
      const target = clamp(el.offsetLeft - (toc.clientWidth - el.offsetWidth) / 2, 0, max);
      if (Math.abs(toc.scrollLeft - target) > 4) toc.scrollTo({ left: target, behavior: behavior });
    } else {
      const max = toc.scrollHeight - toc.clientHeight;
      if (max <= 2) return;
      const target = clamp(el.offsetTop - (toc.clientHeight - el.offsetHeight) / 2, 0, max);
      if (Math.abs(toc.scrollTop - target) > 4) toc.scrollTo({ top: target, behavior: behavior });
    }
  }

  function setActive(key, opts) {
    opts = opts || {};
    if (key !== 'test' && !/^c[1-6]$/.test(key)) key = 'test';
    const changed = state.activeKey !== key;
    state.activeKey = key;
    $$('.toc-item', toc).forEach(btn => {
      const on = btn.dataset.target === key;
      btn.classList.toggle('is-active', on);
      if (on) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
    const activeEl = $('.toc-item.is-active', toc);
    if (!activeEl) return;
    const animate = opts.animate !== false;
    movePill(animate, activeEl);
    if (changed || opts.reveal) revealTocItem(activeEl, animate);
  }

  function syncActiveFromScroll(instant) {
    if (state.view !== 'study') {
      if (state.activeKey !== 'test') setActive('test', { animate: !instant });
      return;
    }
    const line = isCompact() ? 176 : 190;
    let active = 'test';
    for (let i = 0; i < CHAPTERS.length; i++) {
      const sec = document.getElementById('chuong-' + CHAPTERS[i].n);
      if (sec && sec.getBoundingClientRect().top <= line) active = 'c' + CHAPTERS[i].n;
    }
    const doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) active = 'c6';
    setActive(active, { animate: !instant, reveal: !!instant });
  }

  let spyTimer = 0;
  function releaseSpyLock() {
    window.clearTimeout(spyTimer);
    spyTimer = 0;
    state.spyLockUntil = 0;
    if (state.view === 'study') syncActiveFromScroll(true);
  }
  function holdSpy() {
    // Cuộn mượt đường dài (nhảy từ chương 6 về đầu trang) có thể kéo dài hơn 1s:
    // cứ còn sự kiện cuộn thì gia hạn khoá thêm 180ms, dừng cuộn mới đồng bộ lại.
    if (spyTimer) {
      window.clearTimeout(spyTimer);
      spyTimer = window.setTimeout(releaseSpyLock, 180);
    }
  }
  function lockSpy(ms) {
    state.spyLockUntil = performance.now() + ms;
    window.clearTimeout(spyTimer);
    spyTimer = window.setTimeout(releaseSpyLock, ms + 90);
  }

  function scrollToKey(key, opts) {
    opts = opts || {};
    const el = key === 'test' ? setupEl : document.getElementById('chuong-' + String(key).slice(1));
    if (!el) return;
    const gap = isCompact() ? 118 : 24;
    const y = Math.max(0, window.scrollY + el.getBoundingClientRect().top - gap);
    setActive(key, { animate: true });
    lockSpy(1000);
    window.scrollTo({ top: y, behavior: (opts.instant || reduceMotion()) ? 'instant' : 'smooth' });
  }

  function goStudyAt(key, opts) {
    opts = opts || {};
    state.view = 'study';
    store.set(K.view, 'study');
    studyView.hidden = false;
    testView.hidden = true;
    testView.innerHTML = '';
    renderSetup();
    if (key) {
      const canResume = opts.resume !== false && /^c[1-6]$/.test(key);
      if (!canResume || !resumeChapter(key)) scrollToKey(key);
    } else { window.scrollTo({ top: 0, behavior: 'instant' }); syncActiveFromScroll(true); }
    updateReadbar();
  }

  function resumeQidForChapter(n) {
    const last = state.progress.last && state.progress.last[n];
    const lastQ = last ? qById.get(last) : null;
    if (lastQ && lastQ.chapter === n) return lastQ.id;
    // Dữ liệu cũ chưa có mục "last": lấy câu xa nhất đã làm trong chương (theo thứ tự câu hỏi).
    let fallback = null;
    DATA.forEach(q => {
      if (q.chapter !== n) return;
      const wrong = state.progress.wrong[q.id];
      if (state.progress.solved[q.id] || (wrong && wrong.length)) fallback = q.id;
    });
    return fallback;
  }

  function focusQuestion(qid) {
    const q = qById.get(qid);
    if (!q) return;
    const card = document.getElementById('q-' + qid);
    if (!card) return;
    const y = Math.max(0, window.scrollY + card.getBoundingClientRect().top - (isCompact() ? 132 : 26));
    setActive('c' + q.chapter, { animate: true });
    lockSpy(950);
    window.scrollTo({ top: y, behavior: reduceMotion() ? 'auto' : 'smooth' });
    card.classList.remove('q-flash');
    void card.offsetWidth;
    card.classList.add('q-flash');
    window.setTimeout(() => card.classList.remove('q-flash'), 2000);
  }

  function resumeChapter(key) {
    const qid = resumeQidForChapter(Number(String(key).slice(1)));
    if (!qid) return false;
    const card = document.getElementById('q-' + qid);
    if (!card) return false;
    const sec = card.closest('.chapter');
    if (card.hidden || (sec && sec.hidden)) resetStudyFilters();
    focusQuestion(qid);
    return true;
  }

  function resetStudyFilters() {
    if (state.studyFilter === 'all' && !state.studyQuery) return;
    state.studyFilter = 'all';
    state.studyQuery = '';
    const inp = $('#studySearch');
    if (inp) inp.value = '';
    $$('[data-act="filter-study"]', studyToolsEl).forEach(b => {
      const on = b.dataset.filter === 'all';
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStudyFilter();
  }

  function onContinueStudy() {
    resetStudyFilters();
    const idx = firstUnsolvedIndex();
    if (idx === -1) {
      if (state.view !== 'study') goStudyAt('c1', { resume: false }); else scrollToKey('c1');
      showToast('Bạn đã đúng toàn bộ ' + TOTAL + ' câu! Tuyệt vời 🎉');
      return;
    }
    const q = DATA[idx];
    if (state.view !== 'study') {
      state.view = 'study';
      store.set(K.view, 'study');
      studyView.hidden = false;
      testView.hidden = true;
      testView.innerHTML = '';
      renderSetup();
      focusQuestion(q.id);
      updateReadbar();
    } else {
      focusQuestion(q.id);
    }
  }

  async function onToc(target) {
    if (target !== 'test' && !/^c[1-6]$/.test(target)) return;
    if (state.view === 'exam') {
      if (target === 'test') { onPauseExam(); return; }
      const ok = await confirmDialog({
        title: 'Rời bài thi để xem phần học?',
        text: 'Bài thi đang làm vẫn được lưu lại. Bạn có thể quay lại mục “Thi thử” để làm tiếp trước khi hết giờ.',
        confirmText: 'Rời khỏi',
        cancelText: 'Ở lại làm bài'
      });
      if (!ok) return;
      goStudyAt(target);
      return;
    }
    if (state.view === 'result') { goStudyAt(target); return; }
    if (target !== 'test' && resumeChapter(target)) return;
    scrollToKey(target);
  }

  /* ------------------------------------------------------------------------
     Đồng hồ đếm ngược (chạy cả khi rời màn thi để tự nộp khi hết giờ)
     ------------------------------------------------------------------------ */
  let tickHandle = 0;
  function tick() {
    const ex = state.exam;
    const now = Date.now();
    if (state.view === 'exam' && ex) {
      const rem = ex.endAt - now;
      const tt = document.getElementById('examTimerText');
      const t = document.getElementById('examTimer');
      if (tt) tt.textContent = fmtTime(rem);
      if (t) {
        t.classList.toggle('is-warn', rem <= 10 * 60 * 1000 && rem > 2 * 60 * 1000);
        t.classList.toggle('is-danger', rem <= 2 * 60 * 1000);
      }
      if (rem <= 0) finishExam(true);
      return;
    }
    if (ex) {
      const rem = ex.endAt - now;
      if (rem <= 0) {
        if (state.view === 'study') {
          finishExam(true, { openResult: false });
          showToast('Bài thi trước đã hết giờ và được nộp tự động.');
          updateReadbar();
        }
        return;
      }
      $$('[data-resume-time]').forEach(el => { el.textContent = fmtTime(rem); });
    }
  }
  function startTicker() {
    if (tickHandle) return;
    tickHandle = window.setInterval(tick, 500);
    tick();
  }

  /* ------------------------------------------------------------------------
     Hỏi bài — chatbox offline: nhận số câu 1–560 hoặc tìm theo nội dung
     ------------------------------------------------------------------------ */
  const QA_GREETING = 'Xin chào! Bạn muốn tôi giải thích câu nào? Hãy gửi cho tôi số câu hoặc câu hỏi mà bạn muốn giải thích.';
  const QA_STOP = new Set('la gi nao sao ai bao nhieu nay duoc khong hay em nhe ah ak nha oi vay va qua hom'.split(' '));
  const QA_ASK_PHRASES = [
    'cho toi hoi', 'cho minh hoi', 'toi muon hoi', 'minh muon hoi', 'toi muon biet', 'minh muon biet',
    'giai thich', 'giang giai', 'cho biet', 'noi ro', 'trinh bay', 'lam on', 'vui long',
    'la gi', 'nghia la gi', 'the nao', 'nhu the nao', 'bao nhieu', 'tai sao', 'vi sao', 'o dau', 'dung khong', 'phai khong'
  ];
  const QA_ICON_BOT = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>';
  let qaWidget, qaPanel, qaFab, qaLog, qaInput, qaSend;
  let qaIndex = null;
  let qaOpenTimer = 0;
  let qaEverOpened = false;

  function qaNorm(s) {
    let x = String(s == null ? '' : s).toLowerCase();
    if (x.normalize) x = x.normalize('NFD');
    let out = '';
    for (let i = 0; i < x.length; i++) {
      const code = x.charCodeAt(i);
      if (code >= 0x0300 && code <= 0x036f) continue;
      out += x[i];
    }
    out = out.replace(/đ/g, 'd');
    return out.replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function qaTokens(raw) {
    let n = ' ' + qaNorm(raw) + ' ';
    for (let i = 0; i < QA_ASK_PHRASES.length; i++) {
      const phrase = ' ' + QA_ASK_PHRASES[i] + ' ';
      while (n.indexOf(phrase) >= 0) n = n.replace(phrase, ' ');
    }
    const seen = {};
    const out = [];
    n.trim().split(' ').forEach(t => {
      if (t.length < 2 || QA_STOP.has(t) || seen[t]) return;
      seen[t] = 1;
      out.push(t);
    });
    return out;
  }

  function qaEnsureIndex() {
    if (qaIndex) return qaIndex;
    qaIndex = DATA.map(q => ({
      q: q,
      stem: ' ' + qaNorm(q.stem) + ' ',
      opts: ' ' + q.options.map(qaNorm).join(' ') + ' ',
      explain: ' ' + qaNorm(q.explain) + ' '
    }));
    return qaIndex;
  }

  function qaParseNumber(raw) {
    const n = qaNorm(raw);
    if (!n) return null;
    // Câu dài (dán nguyên đề) thì đi tìm theo nội dung, tránh hiểu nhầm chữ "câu N" trong đề.
    if (n.length > 80 || n.split(' ').length > 12) return null;
    let m = n.match(/(?:^|\s)(?:cau|q)\s*(?:so\s*)?(\d{1,6})(?=\s|$)/);
    if (m) return Number(m[1]);
    m = n.match(/^(?:so\s*)?(\d{1,6})(?=\s|$)/);
    if (m) {
      const rest = n.slice(m[0].length).trim();
      const restTokens = rest ? rest.split(' ').filter(t => t.length >= 2 && !QA_STOP.has(t)) : [];
      if (!rest || restTokens.length <= 3) return Number(m[1]);
    }
    return null;
  }

  function qaIsGreeting(n) {
    return /^(?:xin\s+)?chao(?:\s+(?:ban|a|nhe|oi|nhieu|ban\s+oi))*$/.test(n) ||
      /^(?:hello|hi|hey|alo)(?:\s+(?:ban|a|nhe|oi|ban\s+oi))*$/.test(n);
  }

  function qaIsHelp(n) {
    return /^(?:help|huong dan(?:\s+(?:su dung|cach dung))?|cach dung|ban la ai|ban lam duoc gi|tro giup|giup(?:\s+(?:toi|minh))?\s+voi|menu)$/.test(n);
  }

  // Tìm câu gần nhất theo từ khóa (bỏ dấu, không phân biệt hoa thường).
  function qaSearch(raw) {
    const tokens = qaTokens(raw);
    if (!tokens.length) return { tokens: tokens, results: [] };
    const phrase = tokens.join(' ');
    const index = qaEnsureIndex();
    const results = [];
    for (let k = 0; k < index.length; k++) {
      const it = index[k];
      let score = 0;
      let hits = 0;
      for (let t = 0; t < tokens.length; t++) {
        const tok = tokens[t];
        let hit = false;
        if (it.stem.indexOf(' ' + tok + ' ') >= 0) { score += 7; hit = true; }
        else if (tok.length >= 4 && it.stem.indexOf(tok) >= 0) { score += 3; hit = true; }
        if (it.opts.indexOf(' ' + tok + ' ') >= 0) { score += 4; hit = true; }
        else if (tok.length >= 4 && it.opts.indexOf(tok) >= 0) { score += 1.5; hit = true; }
        if (it.explain.indexOf(' ' + tok + ' ') >= 0) { score += 2.5; hit = true; }
        else if (tok.length >= 4 && it.explain.indexOf(tok) >= 0) { score += 0.8; hit = true; }
        if (hit) hits++;
      }
      if (it.stem.indexOf(phrase) >= 0) score += 15;
      else if (it.opts.indexOf(phrase) >= 0) score += 10;
      else if (it.explain.indexOf(phrase) >= 0) score += 6;
      const coverage = hits / tokens.length;
      score += coverage * 8;
      // Bắt buộc khớp phần lớn từ khóa (≥ 60%, trừ truy vấn 1 từ) để tránh trả lời lạc đề.
      if (score > 0.5 && (tokens.length === 1 || coverage >= 0.6)) results.push({ q: it.q, score: score });
    }
    results.sort((a, b) => b.score - a.score || a.q._i - b.q._i);
    return { tokens: tokens, results: results };
  }

  function qaChipsHtml(nums, label) {
    return '<div class="qa-chips">' +
      (label ? '<span class="qa-suggest-label">' + esc(label) + '</span>' : '') +
      nums.map(n => '<button type="button" class="qa-chip" data-act="qa-ask" data-q="' + n + '">Câu ' + n + '</button>').join('') +
    '</div>';
  }

  function qaGreetingHtml() {
    return '<p>' + esc(QA_GREETING) + '</p>' + qaChipsHtml([1, 100, 500]);
  }

  // Các ký hiệu viết tắt xuất hiện trong câu (t, c, v, m, ...): giải nghĩa ngay dưới phần giải thích.
  function qaSymbols(q) {
    const text = (q.stem + ' ' + q.options[q.correct] + ' ' + q.explain)
      .replace(/C\s*\.\s*Mác/g, 'Mác')
      .replace(/V\s*\.\s*I\s*\.?\s*Lênin/g, 'Lênin')
      .replace(/P\s*\.\s*Samuelson/g, 'Samuelson')
      .replace(/(^|[^A-Za-zÀ-ỹ])A\s*,\s*B\s*,\s*C(?![A-Za-zÀ-ỹ])/g, '$1 ');
    const yes = re => re.test(text);
    const c = yes(/(^|[^A-Za-zÀ-ỹ])c(?![A-Za-zÀ-ỹ0-9'’′])/);
    const C = yes(/(^|[^A-Za-zÀ-ỹ])C(?![A-Za-zÀ-ỹ'’′])/);
    const v = yes(/(^|[^A-Za-zÀ-ỹ])v(?![A-Za-zÀ-ỹ0-9'’′])/);
    const V = yes(/(^|[^A-Za-zÀ-ỹ])V(?![A-Za-zÀ-ỹ'’′])/);
    const cv = yes(/(^|[^A-Za-zÀ-ỹ])c\s*\/\s*v(?![A-Za-zÀ-ỹ])/);
    const Cv = yes(/(^|[^A-Za-zÀ-ỹ])C\s*\/\s*V(?![A-Za-zÀ-ỹ])/);
    const m = yes(/(^|[^A-Za-zÀ-ỹ])m(?![A-Za-zÀ-ỹ0-9'’′])/);
    const mp = yes(/(^|[^A-Za-zÀ-ỹ])m['’′]/);
    const M = yes(/(^|[^A-Za-zÀ-ỹ])M(?![A-Za-zÀ-ỹ0-9'’′])/);
    const tl = yes(/(^|[^A-Za-zÀ-ỹ])t(?![A-Za-zÀ-ỹ0-9'’′])/);
    const tp = yes(/(^|[^A-Za-zÀ-ỹ])t['’′]/);
    const H = yes(/(^|[^A-Za-zÀ-ỹ])H(?![A-Za-zÀ-ỹ0-9'’′])/);
    const T = yes(/(^|[^A-Za-zÀ-ỹ])T(?![A-Za-zÀ-ỹ0-9'’′])/);
    const Tp = yes(/(^|[^A-Za-zÀ-ỹ])T['’′]/);
    const k = yes(/(^|[^A-Za-zÀ-ỹ])k(?![A-Za-zÀ-ỹ0-9'’′])/);
    const K = yes(/(^|[^A-Za-zÀ-ỹ])K(?![A-Za-zÀ-ỹ0-9'’′])/);
    const p = yes(/(^|[^A-Za-zÀ-ỹ])p(?![A-Za-zÀ-ỹ0-9'’′\u0304\u0305])/);
    const P = yes(/(^|[^A-Za-zÀ-ỹ])P(?![A-Za-zÀ-ỹ'’′\u0304\u0305])/);
    const pp = yes(/(^|[^A-Za-zÀ-ỹ])p['’′]/);
    const Pp = yes(/(^|[^A-Za-zÀ-ỹ])P['’′]/);
    const hasBar = /[pP][\u0304\u0305](?!\s*['’′])/.test(text);
    const hasBarP = /[pP][\u0304\u0305]\s*['’′]/.test(text);
    const z = yes(/(^|[^A-Za-zÀ-ỹ])z(?![A-Za-zÀ-ỹ0-9'’′])/);
    const zp = yes(/(^|[^A-Za-zÀ-ỹ])z['’′]/i);
    const G = yes(/(^|[^A-Za-zÀ-ỹ])G(?![A-Za-zÀ-ỹ'’′])/);
    const GCSX = yes(/(^|[^A-Za-zÀ-ỹ])GCSX(?![A-Za-zÀ-ỹ])/);
    const TBCV = yes(/(^|[^A-Za-zÀ-ỹ])TBCV(?![A-Za-zÀ-ỹ])/);
    const hasTySuatBQ = /tỷ suất lợi nhuận bình quân/.test(text);
    const pDef = /lợi nhuận bình quân/.test(text.replace(/tỷ suất lợi nhuận bình quân/g, '')) ? 'lợi nhuận bình quân' : 'lợi nhuận';
    const ppDef = hasTySuatBQ ? 'tỷ suất lợi nhuận bình quân' : 'tỷ suất lợi nhuận';
    const out = [];
    const add = (k, def) => out.push({ k: k, v: def });
    if (c) add('c', 'tư bản bất biến');
    if (C) add('C', /C là giá trị cũ/.test(text) ? 'giá trị cũ chuyển từ tư liệu sản xuất' : 'tổng tư bản bất biến');
    if (v) add('v', 'tư bản khả biến');
    if (V) add('V', 'tổng tư bản khả biến');
    if (cv || Cv) add(Cv ? 'C/V' : 'c/v', 'cấu tạo hữu cơ của tư bản');
    if (m) add('m', 'giá trị thặng dư');
    if (mp) add("m'", 'tỷ suất giá trị thặng dư');
    if (M) add('M', 'khối lượng (tổng) giá trị thặng dư');
    if (tl) add('t', 'thời gian lao động tất yếu');
    if (tp) add("t'", 'thời gian lao động thặng dư');
    if (H) add('H', 'hàng hoá');
    if (T) add('T', 'tiền');
    if (Tp) add("T'", 'tiền tăng thêm (lớn hơn T)');
    if (k) add('k', 'chi phí sản xuất tư bản chủ nghĩa');
    if (K) add('K', 'tư bản ứng trước (chi phí sản xuất)');
    if (hasBar) add('p\u0305', 'lợi nhuận bình quân');
    if (hasBarP) add("p\u0305'", 'tỷ suất lợi nhuận bình quân');
    if (!hasBar && !hasBarP) {
      if (p) add('p', pDef);
      else if (P) add('P', 'lợi nhuận');
      if (pp) add("p'", ppDef);
      else if (Pp) add("P'", ppDef);
    }
    if (z) add('z', 'lợi tức');
    if (zp) add("z'", 'tỷ suất lợi tức');
    if (G) add('G', 'tổng giá trị hàng hoá');
    if (GCSX) add('GCSX', 'giá cả sản xuất');
    if (TBCV) add('TBCV', 'tư bản cho vay');
    return out;
  }

  function qaSymbolsHtml(q, cls) {
    const list = qaSymbols(q);
    if (!list.length) return '';
    return '<div class="' + cls + '"><b>Ký hiệu</b><ul>' +
      list.map(x => {
        let kHtml = esc(x.k);
        if (/[\u0304\u0305]/.test(x.k)) {
          kHtml = '<span class="sym-bar">p</span>' + (/['’′]/.test(x.k) ? "'" : '');
        }
        return '<li><code>' + kHtml + ' =</code><span>' + esc(x.v) + '</span></li>';
      }).join('') +
      '</ul></div>';
  }

  function qaAnswerHtml(q, lead) {
    const idx = q._i + 1;
    const opts = q.options.map((opt, i) => {
      const ok = i === q.correct;
      return '<li class="qa-opt' + (ok ? ' is-correct' : '') + '">' +
        '<span class="qa-opt-k" aria-hidden="true">' + LETTERS[i] + '</span>' +
        '<span class="qa-opt-t">' + esc(opt) + '</span>' +
        (ok ? '<span class="qa-opt-ok" role="img" aria-label="Đáp án đúng">' + IC.check + '</span>' : '') +
      '</li>';
    }).join('');
    const meta = [q.part, 'Câu ' + q.num, 'Chương ' + q.chapter].filter(Boolean).join(' · ');
    return '<div class="qa-ans">' +
      (lead ? '<p class="qa-ans-lead">' + esc(lead) + '</p>' : '') +
      '<div class="qa-ans-top">' +
        '<span class="qa-ans-num">Câu ' + idx + '</span>' +
        '<span class="qa-ans-src">' + esc(meta) + '</span>' +
      '</div>' +
      '<p class="qa-ans-stem">' + esc(q.stem) + '</p>' +
      '<ul class="qa-opts" aria-label="Các phương án">' + opts + '</ul>' +
      '<div class="qa-ans-key"><span>Đáp án đúng</span><strong>Phương án ' + LETTERS[q.correct] + ' — ' + esc(q.options[q.correct]) + '</strong></div>' +
      '<div class="qa-ans-explain"><b>Giải thích</b><p>' + esc(q.explain) + '</p></div>' +
      qaSymbolsHtml(q, 'qa-ans-symbols') +
      '<p class="qa-ans-more">Gõ số câu khác (1–' + TOTAL + ') để hỏi tiếp.</p>' +
    '</div>';
  }

  function qaBotHtml(inner, extraClass) {
    const el = document.createElement('div');
    el.className = 'qa-msg qa-msg--bot' + (extraClass ? ' ' + extraClass : '');
    el.innerHTML = '<span class="qa-avatar" aria-hidden="true">' + QA_ICON_BOT + '</span><div class="qa-bubble">' + inner + '</div>';
    qaLog.appendChild(el);
    return el;
  }

  function qaScrollBottom() {
    if (qaLog) qaLog.scrollTop = qaLog.scrollHeight;
  }

  function qaScrollToMessage(el) {
    if (!el || !qaLog) return;
    const go = () => {
      qaLog.scrollTop = Math.max(0, el.offsetTop - 6);
    };
    go();
    window.requestAnimationFrame(go);
  }

  function qaUpdateSend() {
    if (qaSend && qaInput) qaSend.disabled = !qaInput.value.trim();
  }

  function qaRespond(raw) {
    const num = qaParseNumber(raw);
    if (num !== null) {
      if (num < 1 || num > TOTAL) {
        const msg = num < 1
          ? 'Số câu phải từ 1 đến ' + TOTAL + '. Bạn gửi lại số câu nhé.'
          : 'Câu ' + num + ' nằm ngoài danh sách — bộ đề có ' + TOTAL + ' câu, đánh số từ 1 đến ' + TOTAL + '. Bạn gửi lại số câu khác nhé.';
        qaBotHtml('<p>' + esc(msg) + '</p>');
        qaScrollBottom();
        return;
      }
      const q = DATA[num - 1];
      if (!q) {
        qaBotHtml('<p>Không tìm thấy câu ' + num + ' trong dữ liệu. Bạn thử lại số khác nhé.</p>');
        qaScrollBottom();
        return;
      }
      const el = qaBotHtml(qaAnswerHtml(q, null), 'qa-msg--answer');
      qaScrollToMessage(el);
      return;
    }

    const n = qaNorm(raw);
    if (qaIsGreeting(n)) {
      qaBotHtml(qaGreetingHtml());
      qaScrollBottom();
      return;
    }
    if (qaIsHelp(n)) {
      qaBotHtml('<p>Bạn chỉ cần gửi <b>số câu</b> từ 1 đến ' + TOTAL + ' (ví dụ: <b>500</b>) hoặc dán nguyên câu hỏi/từ khóa cần tìm. Mình sẽ trả lời câu hỏi, 4 phương án, đáp án đúng và phần giải thích có sẵn. Mỗi lần một câu nhé!</p>');
      qaScrollBottom();
      return;
    }

    const found = qaSearch(raw);
    if (!found.results.length || found.results[0].score < 10) {
      qaBotHtml('<p>Xin lỗi, mình chưa tìm thấy câu hỏi phù hợp trong ' + TOTAL + ' câu. Bạn hãy gửi <b>số câu</b> (từ 1 đến ' + TOTAL + '), ví dụ: <b>500</b>, hoặc dán nguyên câu hỏi để mình tìm nhé.</p>');
      qaScrollBottom();
      return;
    }
    const top = found.results[0];
    const alts = [];
    for (let i = 1; i < found.results.length && alts.length < 2; i++) {
      if (found.results[i].score >= Math.max(10, top.score * 0.55)) alts.push(found.results[i].q._i + 1);
    }
    const lead = top.score >= 60 ? 'Mình tìm thấy câu khớp với nội dung bạn gửi:' : 'Mình tìm thấy câu gần nhất với nội dung bạn gửi:';
    let html = qaAnswerHtml(top.q, lead);
    if (alts.length) html += qaChipsHtml(alts, 'Câu khác liên quan:');
    const el = qaBotHtml(html, 'qa-msg--answer');
    qaScrollToMessage(el);
  }

  function qaSendMessage(raw, focusInput) {
    if (!qaLog) return;
    const text = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
    if (!text) return;
    const userEl = document.createElement('div');
    userEl.className = 'qa-msg qa-msg--user';
    userEl.innerHTML = '<div class="qa-bubble">' + esc(text) + '</div>';
    qaLog.appendChild(userEl);
    qaLog.scrollTop = qaLog.scrollHeight;
    if (qaInput) { qaInput.value = ''; qaUpdateSend(); }
    qaRespond(text);
    if (focusInput && qaInput) {
      try { qaInput.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ }
    }
  }

  function openQa() {
    if (!qaPanel) return;
    qaPanel.hidden = false;
    qaWidget.classList.add('is-open');
    qaFab.setAttribute('aria-expanded', 'true');
    qaFab.setAttribute('aria-label', 'Đóng khung hỏi bài');
    window.clearTimeout(qaOpenTimer);
    qaOpenTimer = window.setTimeout(() => {
      try { qaInput.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ }
    }, 70);
    if (!qaEverOpened) {
      qaEverOpened = true;
      window.requestAnimationFrame(qaScrollBottom);
    }
  }

  function closeQa(focusFab) {
    if (!qaPanel || qaPanel.hidden) return;
    window.clearTimeout(qaOpenTimer);
    qaPanel.hidden = true;
    qaWidget.classList.remove('is-open');
    qaFab.setAttribute('aria-expanded', 'false');
    qaFab.setAttribute('aria-label', 'Mở khung hỏi bài');
    if (focusFab) {
      try { qaFab.focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ }
    }
  }

  function toggleQa() {
    if (!qaPanel) return;
    if (qaPanel.hidden) openQa(); else closeQa(false);
  }

  function initQa() {
    qaWidget = $('#qaWidget');
    qaPanel = $('#qaPanel');
    qaFab = $('#qaFab');
    qaLog = $('#qaLog');
    qaInput = $('#qaInput');
    qaSend = $('#qaSend');
    if (!qaWidget || !qaPanel || !qaFab || !qaLog || !qaInput || !qaSend) return;
    qaBotHtml(qaGreetingHtml(), 'qa-msg--greet');
    qaUpdateSend();
  }

  /* ------------------------------------------------------------------------
     Sự kiện
     ------------------------------------------------------------------------ */
  let scrollRaf = 0;
  function onScroll() {
    updateReadbar();
    if (state.view !== 'study') return;
    if (spyTimer || performance.now() < state.spyLockUntil) { holdSpy(); return; }
    if (scrollRaf) return;
    scrollRaf = window.requestAnimationFrame(() => {
      scrollRaf = 0;
      if (state.view !== 'study' || spyTimer || performance.now() < state.spyLockUntil) return;
      syncActiveFromScroll(false);
    });
  }

  let resizeRaf = 0;
  function onResize() {
    if (resizeRaf) return;
    resizeRaf = window.requestAnimationFrame(() => {
      resizeRaf = 0;
      const el = $('.toc-item.is-active', toc);
      if (el) { movePill(false, el); revealTocItem(el, false); }
      updateReadbar();
      if (state.view === 'study' && !spyTimer && performance.now() >= state.spyLockUntil) syncActiveFromScroll(true);
    });
  }

  function onStudyFilterBtn(btn) {
    const f = btn.dataset.filter;
    if (!/^(all|unsolved|wrong|solved)$/.test(f)) return;
    state.studyFilter = f;
    $$('[data-act="filter-study"]', studyToolsEl).forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStudyFilter();
  }

  function onRevFilterBtn(btn) {
    const f = btn.dataset.filter;
    if (!/^(all|ok|bad|blank)$/.test(f)) return;
    state.reviewFilter = f;
    $$('[data-act="rev-filter"]', testView).forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('.rev-item', testView).forEach(it => {
      const match = f === 'all' || it.classList.contains('is-' + f);
      it.hidden = !match;
    });
    updateReadbar();
  }

  function onRevJump(btn) {
    const f = btn.dataset.filter;
    if (f !== 'ok' && f !== 'bad') return;
    const filterBtn = $('[data-act="rev-filter"][data-filter="' + f + '"]', testView);
    if (!filterBtn || filterBtn.disabled) return;
    onRevFilterBtn(filterBtn);
    const first = $$('.rev-item', testView).filter(it => !it.hidden)[0];
    if (first) first.open = true;
    const review = $('.review', testView);
    if (review) {
      const y = Math.max(0, window.scrollY + review.getBoundingClientRect().top - (isCompact() ? 132 : 24));
      window.scrollTo({ top: y, behavior: reduceMotion() ? 'auto' : 'smooth' });
      review.classList.remove('review-flash');
      void review.offsetWidth;
      review.classList.add('review-flash');
      window.setTimeout(() => review.classList.remove('review-flash'), 1400);
    }
    updateReadbar();
  }

  function onRevToggleAll(btn) {
    const open = btn.dataset.open !== '1';
    btn.dataset.open = open ? '1' : '0';
    btn.textContent = open ? 'Thu gọn' : 'Mở tất cả';
    $$('.rev-item', testView).forEach(it => {
      if (!it.hidden) it.open = open;
    });
    updateReadbar();
  }

  function onClick(ev) {
    const el = ev.target && ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el) return;
    const act = el.dataset.act;
    if (act === 'pick-study') { onStudyPick(el); return; }
    if (act === 'toc') { onToc(el.dataset.target); return; }
    switch (act) {
      case 'continue-study': onContinueStudy(); break;
      case 'go-setup':
        if (state.view === 'study') { scrollToKey('test'); flashPanel(); }
        else goStudyAt('test');
        break;
      case 'scope': onScope(el); break;
      case 'start-exam': onStartExam(); break;
      case 'resume-exam': onResumeExam(); break;
      case 'discard-exam': onDiscardExam(); break;
      case 'pause-exam': onPauseExam(); break;
      case 'view-result': showResultView(); break;
      case 'pick': onExamPick(Number(el.dataset.opt), el); break;
      case 'prev': onExamMove(-1); break;
      case 'next': onExamMove(1); break;
      case 'goto': onExamGoto(Number(el.dataset.i)); break;
      case 'submit-exam': onSubmitExam(); break;
      case 'new-exam': goStudyAt('test'); flashPanel(); break;
      case 'back-study': onContinueStudy(); break;
      case 'save-choice': setSaveChoice(el.dataset.choice); break;
      case 'satisfied': setSatisfied(el.dataset.choice); break;
      case 'filter-study': onStudyFilterBtn(el); break;
      case 'clear-search':
        state.studyQuery = '';
        { const inp = $('#studySearch'); if (inp) { inp.value = ''; inp.focus(); } }
        applyStudyFilter();
        break;
      case 'clear-filters': resetStudyFilters(); break;
      case 'reset-open': openChapterReset(); break;
      case 'reset-pick': chapterResetDialog(Number(el.dataset.ch)); break;
      case 'reset-back': chapterResetDialog(null); break;
      case 'reset-confirm': doChapterReset(Number(el.dataset.ch)); break;
      case 'open-feedback': feedbackDialog(); break;
      case 'edit-profile': profileDialog(); break;
      case 'rev-jump': onRevJump(el); break;
      case 'rev-filter': onRevFilterBtn(el); break;
      case 'rev-toggle-all': onRevToggleAll(el); break;
      case 'qa-toggle': toggleQa(); break;
      case 'qa-close': closeQa(true); break;
      case 'qa-ask':
        if (el.dataset.q) qaSendMessage('Câu ' + el.dataset.q, false);
        break;
      default: break;
    }
  }

  function onSubmit(ev) {
    const qaForm = ev.target && ev.target.closest ? ev.target.closest('form[data-form="qa"]') : null;
    if (qaForm) {
      ev.preventDefault();
      qaSendMessage(qaInput ? qaInput.value : '', true);
      return;
    }
    const form = ev.target && ev.target.closest ? ev.target.closest('form[data-form="save-profile"]') : null;
    if (!form) return;
    ev.preventDefault();
    onSaveProfile(form);
  }

  let searchTimer = 0;
  function onInput(ev) {
    if (ev.target && ev.target.id === 'studySearch') {
      state.studyQuery = ev.target.value || '';
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(applyStudyFilter, 120);
      return;
    }
    if (ev.target && ev.target.id === 'qaInput') { qaUpdateSend(); return; }
    const inp = ev.target && ev.target.closest ? ev.target.closest('.field input') : null;
    if (!inp) return;
    const field = inp.closest('.field');
    if (field) field.classList.remove('is-error');
    inp.removeAttribute('aria-invalid');
  }

  function onKeydown(ev) {
    const dlg = $('#modal');
    const modalOpen = !!(dlg && dlg.open);
    if (ev.key === 'Escape' && qaPanel && !qaPanel.hidden && !modalOpen) {
      ev.preventDefault();
      closeQa(true);
      return;
    }
    if (state.view !== 'exam' || !state.exam) return;
    if (modalOpen) return;
    if (ev.target && ev.target.closest && ev.target.closest('#qaWidget')) return;
    const tag = ev.target && ev.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); onExamMove(-1); }
    else if (ev.key === 'ArrowRight') { ev.preventDefault(); onExamMove(1); }
    else if (/^[1-4]$/.test(ev.key)) {
      const idx = Number(ev.key) - 1;
      const btn = $('.exam-opt[data-opt="' + idx + '"]', testView);
      if (btn) onExamPick(idx, btn);
    }
  }

  function bindEvents() {
    document.addEventListener('click', onClick);
    document.addEventListener('submit', onSubmit);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
  }

  /* ------------------------------------------------------------------------
     Khởi động
     ------------------------------------------------------------------------ */
  function init() {
    if (!TOTAL) {
      document.body.innerHTML = '<p style="padding:40px;font-family:sans-serif">Không tải được dữ liệu câu hỏi (data.js).</p>';
      return;
    }
    cacheDom();
    initQa();
    buildToc();
    renderProfileUi();
    renderStudyTools();
    renderChapters();
    updateProgressUi();
    bindEvents();

    const savedView = store.get(K.view, 'study');
    if (savedView === 'exam' && state.exam) {
      if (Date.now() >= state.exam.endAt) {
        renderSetup();
        finishExam(true, { openResult: true });
      } else {
        renderSetup();
        enterExamView();
      }
    } else if (savedView === 'result' && state.result) {
      renderSetup();
      showResultView();
    } else {
      if (state.exam && Date.now() >= state.exam.endAt) finishExam(true, { openResult: false });
      state.view = 'study';
      studyView.hidden = false;
      testView.hidden = true;
      testView.innerHTML = '';
      renderSetup();
      updateProgressUi();
      window.scrollTo({ top: 0, behavior: 'instant' });
      window.requestAnimationFrame(() => {
        syncActiveFromScroll(true);
        const el = $('.toc-item.is-active', toc);
        if (el) { movePill(false, el); revealTocItem(el, false); }
        updateReadbar();
      });
    }
    if (state.view !== 'study') {
      window.requestAnimationFrame(() => {
        const el = $('.toc-item.is-active', toc);
        if (el) movePill(false, el);
        updateReadbar();
      });
    }
    startTicker();
  }

  init();
})();
