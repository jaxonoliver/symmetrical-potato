/* The Leonida Files: app shell. Hash routes, localStorage progress, spoiler-safe search. */
(function () {
  'use strict';
  const LF = window.LF;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const e = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const by = (arr) => { const m = {}; arr.forEach((o) => { m[o.id] = o; }); return m; };
  const GM = by(LF.guides), TM = by(LF.tricks), PM = by(LF.places), CM = by(LF.characters), RM = by(LF.regions), VM = by(LF.videos);
  const AL = LF.aliases || {};

  /* ---------- storage ---------- */
  const KEY = 'leonida-files/v1';
  let persisted = true;
  function load() { try { const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null; } catch (_) { persisted = false; return null; } }
  const S = Object.assign({ bm: {}, steps: {}, done: {}, notes: {}, free: '', theories: [], col: {}, moments: [], ver: '', ch: 0, seen: {} }, load() || {});
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); persisted = true; } catch (_) { persisted = false; } }
  const REV = {}; // spoiler reveal state, memory only

  /* ---------- small helpers ---------- */
  const ST = { complete: ['Complete', 'ok'], partial: ['Partial', 'warn'], stub: ['Stub', 'bad'] };
  const LBLW = { 'Player-reported': 'Unverified (player-reported)', 'Confirmed on this version': 'Confirmed' };
  const LBLI = { 'Confirmed on this version': '✓ ', 'Player-reported': '? ', 'Conflicting reports': '⚠ ', 'Patched': '✕ ', 'Source-documented': '§ ' };
  const lblTag = (l) => tag(LBLW[l] || l, LBL[l], LBLI[l] || '');
  const LBL = { 'Confirmed on this version': 'ok', 'Player-reported': 'warn', 'Conflicting reports': 'pink', 'Patched': 'bad', 'Source-documented': 'teal' };
  const IC = { ok: '✓ ', warn: '? ', bad: '✕ ', pink: '⚠ ' };
  const tag = (t, c, i) => `<span class="tag ${c || ''}">${i === false ? '' : (i || IC[c] || '')}${e(t)}</span>`;
  const sp = (html, label, key, block) => {
    const k = key || ('r' + Math.random().toString(36).slice(2, 8));
    return `<span class="sp${block ? ' block' : ''}${REV[k] ? ' open' : ''}" data-k="${e(k)}"><button class="spb" type="button" data-sp="${e(k)}" aria-expanded="false">${e(label || 'Spoiler. Tap to show')}</button><span class="spt">${html}</span></span>`;
  };
  const place = (id) => PM[id] ? `<a href="#/p/${id}">${e(PM[id].n)}</a>` : '';
  const guideTitle = (g) => g.nameSpoil ? sp(e(g.n), 'Name hidden. Tap to show', 'nm-' + g.id) : e(g.n);
  const bmBtn = (key) => `<button class="btn sm bmk" type="button" data-bm="${e(key)}" aria-pressed="${!!S.bm[key]}">${S.bm[key] ? 'Bookmarked' : 'Bookmark'}</button>`;
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const stepId = (s, i) => s.id || ('s' + (i + 1));
  const stepsDone = (g) => (g.steps || []).filter((s, i) => (S.steps[g.id] || {})[stepId(s, i)]).length;
  const ytLink = (id, ts) => 'https://www.youtube.com/watch?v=' + id + (ts ? '&t=' + ts + 's' : '');
  const srcLink = (s) => `<a href="${e(s.u)}" target="_blank" rel="noopener noreferrer">${e(s.l)}</a>${s.ts ? ' <span class="tag teal">at ' + e(s.ts) + '</span>' : ''}${s.note ? `<span class="tip">${e(s.note)}</span>` : ''}`;


  /* ---------- availability by chapter ---------- */
  const openCh = (g) => (g.ch === 'Any' ? 0 : (+g.ch || 1));
  const ago = (t) => { const d = Math.floor((Date.now() - t) / 864e5); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; };
  function avail(g) {
    const a = (LF.avail || {})[g.id] || {}, cur = S.ch | 0, o = openCh(g);
    const R = (k, w, i, c, long) => ({ k, w, i, c, long, a });
    if (S.done[g.id]) return R('done', 'Done', '✓', 'ok', 'You marked this complete.');
    if (a.kind === 'closes' && cur && cur > a.until) return R('gone', 'Gone per source', '✕', 'bad', a.note);
    if (cur && o > cur) return R('soon', 'Opens in Chapter ' + o, '›', '', 'Not open yet at Chapter ' + cur + '.');
    if (a.kind === 'risk' && cur >= a.risk) return R('risk', 'At risk', '⚠', 'pink', a.note);
    if (a.kind === 'timed') return R('timed', 'Time-limited', '⏱', 'warn', a.note);
    if (!cur) return R('unk', o ? 'Opens Chapter ' + o : 'Any chapter', '?', '', 'Set your chapter on the Play tab to see what you missed.');
    const n = o ? cur - o : 0;
    return R('open', o ? (n ? 'Open ' + n + ' chapter' + (n > 1 ? 's' : '') : 'Open this chapter') : 'Open any time', '●', 'teal', o ? 'Opened in Chapter ' + o + '. You are in Chapter ' + cur + '.' : 'Not tied to a chapter.');
  }
  const vtag = (v) => tag(v.w, v.c, v.i + ' ');

  /* ---------- version logic ---------- */
  const vIdx = (v) => LF.versions.findIndex((x) => x.id === v);
  function resolve(t, sel) {
    const v = t.ver || {};
    if (!sel) {
      if (v.patched) return { k: 'unk', txt: `Patched in ${v.patched.v} (${v.patched.date}). Pick your version to compare.` };
      if (v.last) return { k: 'unk', txt: `Last report: ${v.last.v} (${v.last.date}). Pick your version to compare.` };
      return { k: 'unk', txt: 'Version unknown. No source states one.' };
    }
    const si = vIdx(sel);
    if (v.patched && si >= vIdx(v.patched.v)) return { k: 'patched', txt: `Patched on ${sel}. The fix shipped in ${v.patched.v} (${v.patched.date}).` };
    if (v.last) {
      const li = vIdx(v.last.v);
      if (li === si) return { k: 'works', txt: `Reported on ${sel} (${v.last.date}).` };
      if (li < si) return { k: 'older', txt: `Last reported on ${v.last.v} (${v.last.date}). No report on ${sel}.` };
      return { k: 'newer', txt: `Reported on ${v.last.v}, a later version than ${sel}.` };
    }
    return { k: 'unk', txt: 'Version unknown. No source states one.' };
  }
  const resTag = (r) => tag({ patched: 'Patched on your version', works: 'Reported on your version', older: 'Older report only', newer: 'Reported on a later version', unk: 'Version unknown' }[r.k], { patched: 'bad', works: 'ok', older: 'warn', newer: 'warn', unk: 'warn' }[r.k]);

  /* ---------- search ---------- */
  const STOP = new Set(['the', 'a', 'an', 'to', 'of', 'and', 'in', 'on', 'i', 'it', 'is', 'my', 'how', 'do']);
  const tok = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w));
  function lev1(a, b) { // true when edit distance <= 1
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, d = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++d > 1) return false;
      if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
    }
    return d + (a.length - i) + (b.length - j) <= 1;
  }
  const IDX = [];
  function add(type, id, title, sub, hash, fields) { IDX.push({ type, id, title, sub, hash, f: fields.map(([w, txt]) => [w, tok(txt)]) }); }
  function buildIndex() {
    LF.guides.forEach((g) => {
      const c = CM[g.ct], rg = RM[g.rg];
      add('Mission', g.id, g.nameSpoil ? 'Mission (name hidden)' : g.n, [c && c.n, (g.pl || []).map((p) => PM[p] && PM[p].n).filter(Boolean).join(', ')].filter(Boolean).join(' · '), '#/m/' + g.id,
        [[g.nameSpoil ? 0 : 10, g.nameSpoil ? '' : g.n], [g.nameSpoil ? 0 : 8, g.nameSpoil ? '' : (g.alt || []).join(' ')], [5, (c ? c.n : '') + ' ' + (g.pl || []).map((p) => PM[p] ? PM[p].n : '').join(' ')], [3, rg ? rg.name : ''], [2, g.blurb], [1.5, g.kw], [1, g.go && g.go.spot]]);
    });
    LF.tricks.forEach((t) => add(t.type === 'glitch' ? 'Glitch' : 'Trick', t.id, t.n, t.label, '#/t/' + t.id, [[10, t.n], [4, t.tags], [2, t.what], [1, (t.where || '') + ' ' + (t.why || '')]]));
    LF.places.forEach((p) => add('Place', p.id, p.n, (RM[p.rg] || {}).name, '#/p/' + p.id, [[10, p.n], [2, p.note]]));
    LF.characters.forEach((c) => add('Character', c.id, c.n, c.role, '#/c/' + c.id, [[10, c.n], [2, c.role]]));
    LF.cheats.forEach((c) => add('Cheat', c.id, c.n, c.cat + ' · unverified', '#/cheats', [[10, c.n], [2, c.eff + ' ' + c.cat]]));
    LF.vehicles.forEach((v) => { add('Vehicles', v.id, v.n, 'Vehicles', '#/vehicles', [[8, v.n], [4, v.items.join(' ')], [1, v.note]]); });
    LF.activities.forEach((a) => add('Activity', a.id, a.n, 'Activity', '#/activities', [[10, a.n], [2, a.note]]));
    LF.collectibles.forEach((c) => add('Collectible', c.id, c.n, c.total + ' to find', '#/collect', [[10, c.n], [3, c.items.join(' ')], [1, c.note]]));
    LF.theories.forEach((t) => add('Theory', t.id, t.spoiler ? 'Theory (hidden)' : t.n, t.label, '#/theories', t.spoiler ? [[0, '']] : [[10, t.n], [2, t.claim]]));
    LF.moments.forEach((m) => add('Trailer', m.id, m.n, 'Trailer Detective', '#/trailers', [[10, m.n], [2, m.note]]));
  }
  function search(q) {
    const qt = tok(q);
    if (!qt.length) return [];
    const need = Math.max(1, Math.ceil(qt.length / 2));
    const out = [];
    IDX.forEach((it) => {
      let tot = 0, hit = 0;
      qt.forEach((t) => {
        let best = 0;
        it.f.forEach(([w, words]) => {
          if (!w) return;
          for (const x of words) {
            let m = 0;
            if (x === t) m = 1; else if (t.length >= 2 && x.startsWith(t)) m = 0.7; else if (t.length >= 5 && x.length >= 5 && lev1(x, t)) m = 0.4;
            if (m * w > best) best = m * w;
          }
        });
        if (best) { hit++; tot += best; }
      });
      if (hit >= need) out.push([tot + hit * 2, it]);
    });
    return out.sort((a, b) => b[0] - a[0]).map((x) => x[1]).slice(0, 60);
  }

  /* ---------- trick card ---------- */
  function trickCard(t, sel) {
    const r = resolve(t, sel);
    return `<a class="card" href="#/t/${t.id}"><span class="t">${e(t.n)}</span><span class="s">${lblTag(t.label)}${resTag(r)}${tag(t.xbox === 'confirmed' ? 'Xbox confirmed' : 'Xbox not stated', t.xbox === 'confirmed' ? 'ok' : 'warn')}</span><span class="s">${e(t.what)}</span></a>`;
  }
  const tricksFor = (g) => {
    const ids = new Set(g.tr || []);
    LF.tricks.forEach((t) => { if ((t.attach || []).includes(g.id) || (t.attach || []).some((a) => (g.pl || []).includes(a))) ids.add(t.id); });
    return [...ids].map((i) => TM[i]).filter(Boolean);
  };

  /* ---------- views ---------- */
  function missionCard(g, long) {
    const c = CM[g.ct], n = (g.steps || []).length, d = stepsDone(g), v = avail(g);
    return `<a class="card" href="#/m/${g.id}"><span class="t">${g.nameSpoil ? 'Mission (name hidden)' : e(g.n)}</span><span class="s">${[c && c.n, (g.pl || []).map((p) => PM[p] && PM[p].n).filter(Boolean).join(', ')].filter(Boolean).map(e).join(' · ')}</span><span class="s">${vtag(v)}${d && !S.done[g.id] ? tag(d + '/' + n + ' steps', 'ok') : ''}${S.seen[g.id] ? tag('Seen ' + ago(S.seen[g.id]), '', false) : ''}${g.st !== 'complete' ? tag(ST[g.st][0] + ' guide', ST[g.st][1]) : ''}${S.bm['m:' + g.id] ? tag('Bookmarked', 'pink', '★ ') : ''}</span>${long && v.long ? `<span class="s">${e(v.long)}</span>` : ''}</a>`;
  }

  function vHome() {
    const cur = S.ch | 0, total = LF.guides.length, done = LF.guides.filter((g) => S.done[g.id]).length;
    const V = LF.guides.filter((g) => !S.done[g.id]).map((g) => [g, avail(g)]);
    const attn = V.filter((x) => ['gone', 'risk', 'timed'].includes(x[1].k));
    const open = V.filter((x) => x[1].k === 'open' || x[1].k === 'unk').sort((x, y) => (openCh(x[0]) || 9) - (openCh(y[0]) || 9));
    const soon = V.filter((x) => x[1].k === 'soon');
    const prog = LF.guides.filter((g) => stepsDone(g) && !S.done[g.id]);
    return `<h1 style="position:absolute;left:-9999px">The Leonida Files</h1>
    <h2 style="margin-top:.4rem">Where are you in the story?</h2>
    <div class="chs">${[1, 2, 3, 4].map((n) => `<button class="btn" type="button" data-ch="${n}" aria-pressed="${cur === n}">Chapter ${n}</button>`).join('')}<button class="btn" type="button" data-ch="0" aria-pressed="${!cur}">Not sure</button></div>
    <p class="sm mut">${cur ? 'Pick again when a new chapter starts.' : 'Pick your chapter and I sort what is open, closing or gone.'} I only know chapters, not your clock. Sources document few closing windows, so most missions show as open until you finish them.</p>
    ${attn.length ? `<h2>Needs a look now (${attn.length})</h2>${attn.map((x) => missionCard(x[0], 1)).join('')}` : ''}
    ${prog.length ? `<h2>Keep going</h2>${prog.slice(0, 4).map((g) => missionCard(g)).join('')}` : ''}
    <h2>Open and not done (${open.length})</h2><p class="sm mut">Oldest first. These have been open longest.</p>
    ${open.slice(0, 6).map((x) => missionCard(x[0])).join('')}
    <div class="row"><a class="btn teal" href="#/missions?f=open">See all ${open.length} open</a><button class="btn pri" type="button" data-act="surprise">Surprise me</button></div>
    ${soon.length ? `<h2>Coming later (${soon.length})</h2><a class="card" href="#/missions?f=soon"><span class="t">${soon.length} missions open in later chapters</span><span class="s">Hidden here so they do not spoil the order.</span></a>` : ''}
    <h2>Progress</h2><div class="prog"><i style="width:${pct(done, total)}%"></i></div><p class="sm mut">${done} of ${total} missions marked complete. Last checked ${e(LF.CHECKED)}.</p>
    ${persisted ? '' : '<div class="box warn"><h3>Progress not saving</h3><p>This browser blocked storage. Progress lasts until you close the tab. Use Mine, then Export.</p></div>'}`;
  }

  function vMissions(q) {
    const f = q;
    if (f.view === 'board') {
      return `<h1>By region</h1><p class="mut sm">A list board, not a map. I verified no map pins.</p><div class="row"><a class="btn sm" href="#/missions">Back to story order</a></div><div class="board">${LF.regions.map((r) => {
        const gs = LF.guides.filter((g) => g.rg === r.id);
        if (!gs.length) return '';
        const pls = [...new Set(gs.flatMap((g) => g.pl || []))].map((p) => PM[p] && PM[p].n).filter(Boolean);
        return `<a href="#/missions?rg=${r.id}"><b>${e(r.name)}</b> <span class="tag">${gs.length}</span><span class="tip">${e(r.sub)}</span><span class="tip">${pls.map(e).join(' · ')}</span></a>`;
      }).join('')}</div>`;
    }
    let gs = LF.guides.slice();
    if (f.rg) gs = gs.filter((g) => g.rg === f.rg);
    if (f.ct) gs = gs.filter((g) => g.ct === f.ct);
    if (f.st) gs = gs.filter((g) => g.st === f.st);
    const V = gs.map((g) => [g, avail(g)]);
    const cnt = { all: V.length, open: 0, gone: 0, done: 0, soon: 0 };
    V.forEach(([g, v]) => { if (v.k === 'done') cnt.done++; else if (v.k === 'gone') cnt.gone++; else if (v.k === 'soon') cnt.soon++; else cnt.open++; });
    const fl = f.f || 'all';
    const keep = { all: () => 1, open: (v) => !['done', 'gone', 'soon'].includes(v.k), gone: (v) => v.k === 'gone', done: (v) => v.k === 'done', soon: (v) => v.k === 'soon' }[fl] || (() => 1);
    const shown = V.filter((x) => keep(x[1]));
    const chip = (k, l) => `<a class="btn sm" href="#/missions?f=${k}${f.rg ? '&rg=' + f.rg : ''}${f.ct ? '&ct=' + f.ct : ''}" aria-pressed="${fl === k}">${l} ${cnt[k]}</a>`;
    const cts = [...new Set(LF.guides.map((g) => g.ct).filter(Boolean))].filter((c) => CM[c]);
    const groups = ['1', '2', '3', '4', 'Any'].map((ch) => [ch, shown.filter((x) => x[0].ch === ch)]).filter((x) => x[1].length);
    return `<h1>Missions in story order</h1>
    <p class="sm mut">Order: chapter, then questline. Exact timing inside a chapter depends on story jobs the sources only partly give.${S.ch ? ' You are in Chapter ' + S.ch + '.' : ' Set your chapter on the Play tab.'}</p>
    <div class="chips">${chip('all', 'All')}${chip('open', 'Open')}${chip('gone', 'Gone')}${chip('done', 'Done')}${chip('soon', 'Later')}</div>
    <div class="chips">${groups.map((g) => `<button class="btn sm" type="button" data-jump="grp-${g[0]}">${g[0] === 'Any' ? 'Anytime' : 'Ch ' + g[0]}</button>`).join('')}</div>
    <details><summary class="btn sm">More filters</summary>
    <div class="fl"><div><label class="f" for="frg">Region</label><select id="frg" data-f="rg"><option value="">All regions</option>${LF.regions.map((r) => `<option value="${r.id}"${f.rg === r.id ? ' selected' : ''}>${e(r.name)}</option>`).join('')}</select></div>
    <div><label class="f" for="fct">Contact</label><select id="fct" data-f="ct"><option value="">Everyone</option>${cts.map((c) => `<option value="${c}"${f.ct === c ? ' selected' : ''}>${e(CM[c].n)}</option>`).join('')}</select></div>
    <div><label class="f" for="fst">Guide status</label><select id="fst" data-f="st"><option value="">Any</option><option value="complete"${f.st === 'complete' ? ' selected' : ''}>Complete</option><option value="partial"${f.st === 'partial' ? ' selected' : ''}>Partial</option><option value="stub"${f.st === 'stub' ? ' selected' : ''}>Stub</option></select></div></div>
    <div class="row"><a class="btn sm" href="#/missions?view=board">Browse by region</a></div></details>
    ${groups.map((g) => `<h2 id="grp-${g[0]}">${g[0] === 'Any' ? 'Any chapter' : 'Chapter ' + g[0]} <span class="tag">${g[1].length}</span></h2>${g[1].map((x) => missionCard(x[0])).join('')}`).join('') || '<p class="empty">Nothing here.</p>'}`;
  }

  function vMission(id) {
    const g = GM[id];
    if (!g) return nf();
    const c = CM[g.ct], st = ST[g.st], n = g.steps.length, d = stepsDone(g);
    const pp = LF.PP && LF.PP[g.pp] || null;
    const trs = tricksFor(g);
    const pre = (g.pre || []).map((p) => `<li>${p.sp ? sp(e(p.t), 'Story detail hidden. Tap to show', 'pre-' + g.id + '-' + e(p.t).length) : e(p.t)}${p.tag ? ' ' + tag(p.tag, p.tag === 'disputed' ? 'pink' : 'warn') : ''}</li>`).join('');
    const steps = g.steps.map((s, i) => {
      const sid = stepId(s, i), on = (S.steps[g.id] || {})[sid];
      const dec = s.dec ? `<span class="dec"><b>Decision ahead:</b> ${e(s.dec.q)}${s.dec.o.map((o, k) => `<span class="o">${e(o.l)}: ${sp(e(o.c), 'Show what happens', 'dc-' + g.id + '-' + i + '-' + k)}</span>`).join('')}</span>` : '';
      return `<li class="${on ? 'done' : ''}"><label class="chk"><input type="checkbox" data-step="${g.id}|${sid}"${on ? ' checked' : ''} aria-label="Step ${i + 1}"></label><div class="st"><span class="n">${i + 1}.</span>${e(s.t)}${s.tip ? `<span class="tip">Tip: ${e(s.tip)}</span>` : ''}${dec}</div></li>`;
    }).join('');
    const wont = (g.wont || []).map((w) => `<li>${e(w.t)} ${tag(w.tag, w.tag === 'documented' ? 'ok' : w.tag === 'player-reported' ? 'warn' : '')}</li>`).join('');
    const out = g.fin.out && g.fin.out.length ? `<p>${sp(g.fin.out.map((o) => `<b>${e(o.l)}</b>: ${e(o.c)}`).join('<br>'), 'Story outcomes hidden. Tap to show', 'out-' + g.id, 1)}</p>` : '';
    return `<div class="strip"></div><p class="crumbs"><a href="#/missions">Missions</a>${c ? ` › <a href="#/c/${c.id}">${e(c.n)}</a>` : ''}</p>
    ${bmBtn('m:' + g.id)}<h1>${guideTitle(g)}</h1>
    <p>${tag(st[0] + ' guide', st[1])}${g.who ? tag(g.who) : ''}${g.ch ? tag('Chapter ' + g.ch) : ''}${g.pt ? tag('Part ' + g.pt + ' of ' + g.of) : ''}${tag('Checked ' + LF.CHECKED, 'teal')}</p>
    ${availBlock(g)}
    <p>${e(g.blurb)}</p>
    ${g.st !== 'complete' ? `<div class="box warn"><h3>Incomplete guide</h3><p>Missing:</p><ul>${(g.miss || ['Not stated']).map((m) => `<li>${e(m)}</li>`).join('')}</ul></div>` : ''}
    <div class="top2">
    <div class="box where"><h3>Where to go</h3><p>${e(g.go.lead)}</p><p>${e(g.go.spot)}</p><p>${e(g.go.dir)}</p><p class="mut sm">${(g.pl || []).map(place).filter(Boolean).join(' · ')}${RM[g.rg] ? ' · ' + e(RM[g.rg].name) : ''}. Map pin: not verified.</p></div>
    <div class="box how"><h3>How to start</h3><p>${e(g.start.do)}</p><p><b>You know it started when:</b> ${e(g.start.cue)}</p></div></div>
    <h2>Before you go</h2><ul>${pre || '<li>Nothing listed.</li>'}</ul>
    <h2>Walkthrough</h2>
    <div class="prog"><i style="width:${pct(d, n)}%"></i></div><p class="sm mut">${d} of ${n} steps checked.</p>
    <ol class="steps">${steps}</ol>
    ${trs.length ? `<h3>Tricks that help here</h3>${trs.map((t) => trickCard(t, S.ver)).join('')}` : ''}
    <h2>If it won't start</h2><ul>${wont || '<li>No documented causes.</li>'}</ul>
    <h2>Completion and rewards</h2>
    <dl class="kv"><dt>Done when</dt><dd>${e(g.fin.know)}</dd><dt>You get</dt><dd>${e(g.fin.get)}</dd><dt>Next</dt><dd>${e(g.fin.next)}</dd></dl>${out}
    <div class="row"><button class="btn pri" type="button" data-done="${g.id}" aria-pressed="${!!S.done[g.id]}">${S.done[g.id] ? 'Marked complete. Undo' : 'Mark mission complete'}</button></div>
    <h2>My notes</h2><textarea data-note="${g.id}" placeholder="Private note. Saved on this device.">${e(S.notes[g.id] || '')}</textarea>
    <h2>Sources</h2><ul>${g.pp ? `<li><a href="https://www.powerpyx.com/${e(g.pp)}/" target="_blank" rel="noopener noreferrer">PowerPyx walkthrough</a>${(LF.ppMeta && LF.ppMeta[g.pp]) ? ' · ' + e(LF.ppMeta[g.pp].a) + ', ' + e(LF.ppMeta[g.pp].d) : ''}</li>` : ''}${(g.extra || []).map((x) => `<li><a href="${e(x.u)}" target="_blank" rel="noopener noreferrer">${e(x.l)}</a></li>`).join('')}</ul>
    <p class="sm mut">I wrote these steps in my own words from the sources above. Check the source for exact wording.</p>`;
  }

  function availBlock(g) {
    const v = avail(g), a = v.a, o = openCh(g), seen = S.seen[g.id];
    const close = a.kind === 'closes' ? a.note : a.kind ? a.note : 'No closing window is documented in my sources. That does not prove it never closes.';
    return `<div class="box ${v.k === 'gone' ? 'bad' : v.k === 'open' || v.k === 'done' ? '' : 'warn'}"><h3>When it is open</h3><p>${vtag(v)}</p><p>${e(v.long)}</p><p class="sm mut">Opens: ${o ? 'Chapter ' + o : 'any chapter'}. ${e(a.kind && a.note !== v.long ? a.note : a.kind ? '' : close)}</p><div class="row"><button class="btn sm" type="button" data-seen="${g.id}" aria-pressed="${!!seen}">${seen ? 'Seen ' + ago(seen) + '. Tap to clear' : 'I saw this pop up'}</button></div></div>`;
  }

  function vPlaces() {
    return `<h1>Places</h1>${LF.regions.map((r) => {
      const ps = LF.places.filter((p) => p.rg === r.id);
      if (!ps.length) return '';
      return `<h2>${e(r.name)}</h2>${ps.map((p) => `<a class="card" href="#/p/${p.id}"><span class="t">${e(p.n)}</span><span class="s">${LF.guides.filter((g) => (g.pl || []).includes(p.id)).length} missions</span></a>`).join('')}`;
    }).join('')}`;
  }
  function vPlace(id) {
    const p = PM[id]; if (!p) return nf();
    const gs = LF.guides.filter((g) => (g.pl || []).includes(id));
    const ts = LF.tricks.filter((t) => (t.attach || []).includes(id));
    const co = LF.collectibles.filter((c) => (c.note || '').includes(p.n) || (c.items || []).some((x) => x.includes(p.n.replace(' Labs', ''))));
    return `<p class="crumbs"><a href="#/places">Places</a></p>${bmBtn('p:' + id)}<h1>${e(p.n)}</h1><p class="mut">${e((RM[p.rg] || {}).name)}</p><p>${e(p.note || '')}</p>
    <h2>Side missions here</h2>${gs.map(missionCard).join('') || '<p class="mut">None indexed.</p>'}
    ${ts.length ? `<h2>Tricks and clips here</h2>${ts.map((t) => trickCard(t, S.ver)).join('')}` : ''}
    ${co.length ? `<h2>Collectibles that mention it</h2>${co.map((c) => `<a class="card" href="#/collect"><span class="t">${e(c.n)}</span></a>`).join('')}` : ''}`;
  }
  function vChars() {
    return `<h1>Characters</h1>${LF.characters.map((c) => `<a class="card" href="#/c/${c.id}"><span class="t">${e(c.n)}</span><span class="s">${e(c.role || '')}</span></a>`).join('')}`;
  }
  function vChar(id) {
    const c = CM[id]; if (!c) return nf();
    const gs = LF.guides.filter((g) => g.ct === id);
    return `<p class="crumbs"><a href="#/chars">Characters</a></p>${bmBtn('c:' + id)}<h1>${e(c.n)}</h1><p>${e(c.role || '')}</p><h2>Missions</h2>${gs.map(missionCard).join('') || '<p class="mut">No side mission indexed for this character.</p>'}`;
  }

  function vTricks(q) {
    const sel = q.ver != null ? q.ver : S.ver;
    let ts = LF.tricks.slice();
    if (q.type) ts = ts.filter((t) => t.type === q.type);
    if (q.xbox) ts = ts.filter((t) => t.xbox === q.xbox);
    if (q.mode) ts = ts.filter((t) => (t.mode || '').toLowerCase().includes(q.mode));
    if (q.label) ts = ts.filter((t) => t.label === q.label);
    if (q.hidep) ts = ts.filter((t) => resolve(t, sel).k !== 'patched');
    const tx = q.tq ? tok(q.tq) : [];
    if (tx.length) ts = ts.filter((t) => { const w = tok([t.n, t.tags, t.what, t.where].join(' ')); return tx.every((x) => w.some((y) => y.startsWith(x))); });
    const opt = (v, l, cur) => `<option value="${e(v)}"${cur === v ? ' selected' : ''}>${e(l)}</option>`;
    return `<h1>Tricks, tips and glitches</h1>
    <p class="mut sm">I tested none of these on an Xbox. Each card shows what the source says. Patched entries stay searchable.</p>
    <label class="f" for="tq">Filter tricks</label><input type="text" id="tq" data-fq="tq" value="${e(q.tq || '')}" placeholder="Filter by word" autocomplete="off">
    <div class="fl"><div><label class="f" for="fv">Your game version</label><select id="fv" data-fv="1">${opt('', 'Unknown', sel)}${LF.versions.map((v) => opt(v.id, v.label, sel)).join('')}</select></div>
    <div><label class="f" for="fx">Xbox</label><select id="fx" data-f="xbox">${opt('', 'Any', q.xbox || '')}${opt('confirmed', 'Xbox confirmed', q.xbox || '')}${opt('not-stated', 'Xbox not stated', q.xbox || '')}</select></div>
    <div><label class="f" for="fm">Game mode</label><select id="fm" data-f="mode">${opt('', 'Any', q.mode || '')}${opt('story', 'Story / open world', q.mode || '')}${opt('post-story', 'Post-story', q.mode || '')}</select></div>
    <div><label class="f" for="ft">Type</label><select id="ft" data-f="type">${opt('', 'All', q.type || '')}${['glitch', 'trick', 'control', 'alt-solution', 'how-to'].map((x) => opt(x, x, q.type || '')).join('')}</select></div>
    <div><label class="f" for="fl2">Status label</label><select id="fl2" data-f="label">${opt('', 'Any', q.label || '')}${Object.keys(LBL).map((x) => opt(x, x, q.label || '')).join('')}</select></div></div>
    <div class="row"><button class="btn sm" type="button" data-fh2="1" aria-pressed="${!!q.hidep}">Hide patched on my version</button></div>
    <p class="sm mut">${ts.length} shown. <a href="#/cheats">Cheat codes</a></p>${ts.map((t) => trickCard(t, sel)).join('') || '<p class="empty">Nothing matches.</p>'}`;
  }

  function vTrick(id) {
    const t = TM[id]; if (!t) return nf();
    const sel = S.ver, r = resolve(t, sel);
    const att = (t.attach || []).map((a) => GM[a] ? `<a href="#/m/${a}">${e(GM[a].n)}</a>` : PM[a] ? `<a href="#/p/${a}">${e(PM[a].n)}</a>` : '').filter(Boolean);
    const first = t.xbox_ctrl && t.xbox_ctrl.length;
    return `<div class="strip"></div><p class="crumbs"><a href="#/tricks">Tricks</a></p>${bmBtn('t:' + id)}<h1>${e(t.n)}</h1>
    <p>${lblTag(t.label)}${resTag(r)}${tag(t.xbox === 'confirmed' ? 'Xbox confirmed' : 'Xbox not stated', t.xbox === 'confirmed' ? 'ok' : 'warn')}${tag(t.type)}</p>
    <p>${e(t.what)}</p><p class="mut">${e(t.why)}</p>
    <div class="box ${t.label === 'Patched' ? 'bad' : 'warn'}"><h3>Check this before you try it</h3>
      <p><b>Version:</b> ${e(r.txt)}</p>
      ${t.ver && t.ver.last ? `<p><b>Latest successful report:</b> ${e(t.ver.last.v)}, ${e(t.ver.last.date)}. ${e(t.ver.last.note || '')}</p>` : '<p><b>Latest successful report:</b> unknown.</p>'}
      ${t.ver && t.ver.patched ? `<p><b>Patched:</b> ${e(t.ver.patched.v)} (${e(t.ver.patched.date)}).</p>` : ''}
      ${t.dispute ? `<p><b>Conflict:</b> ${e(t.dispute)}</p>` : ''}
      <p><b>Platform:</b> ${e(t.xboxNote || '')}</p><p><b>Mode:</b> ${e(t.mode || 'Not stated')}</p>
      <p><b>Effects on saves, achievements and progress:</b></p><ul>${(t.fx || []).map((x) => `<li>${e(x)}</li>`).join('')}</ul></div>
    <dl class="kv"><dt>Where</dt><dd>${e(t.where)}</dd><dt>Needs</dt><dd>${e(t.needs)}</dd></dl>
    <h2>Steps${first ? ' (Xbox)' : ''}</h2>
    ${first ? `<ol>${t.xbox_ctrl.map((s) => `<li>${e(s)}</li>`).join('')}</ol>` : ''}
    ${(t.steps || []).length ? `<ol>${t.steps.map((s) => `<li>${e(s.t)}</li>`).join('')}</ol>` : ''}
    ${!first && !(t.steps || []).length ? '<p class="mut">No steps published. The source gives status only.</p>' : ''}
    <dl class="kv"><dt>Success</dt><dd>${e(t.success)}</dd><dt>Undo</dt><dd>${e(t.undo)}</dd></dl>
    ${att.length ? `<h2>Use it here</h2><p>${att.join(' · ')}</p>` : ''}
    <h2>Source and demonstration</h2><ul>${(t.src || []).map((s) => `<li>${srcLink(s)}</li>`).join('')}</ul>`;
  }

  function vCheats() {
    const cats = [...new Set(LF.cheats.map((c) => c.cat))];
    return `<h1>Cheat codes</h1>
    <div class="box bad"><h3>Not verified in GTA VI</h3><p>${e(LF.cheatInfo.status)}. These come from one written list. I did not enter any of them in the game. I copied no codes from older GTA games.</p><ul>${LF.cheatInfo.fx.map((x) => `<li>${e(x)}</li>`).join('')}</ul><p><a href="#/t/${LF.cheatInfo.entry}">How the source says to enter them (Xbox first)</a>. Source: ${srcLink(LF.cheatInfo.source)}</p></div>
    ${cats.map((cat) => `<h2>${e(cat)}</h2>${LF.cheats.filter((c) => c.cat === cat).map((c) => `<div class="card"><span class="t">${e(c.n)}</span><span class="s">${e(c.eff)}</span><span class="s">${tag('Unverified', 'warn')}</span><span class="s">Unlock per source: ${e(c.req)}</span><span class="seq">${c.seq.map((x) => (/^(UP|DOWN|LEFT|RIGHT)$/.test(x) ? e(x) : `<span class="bad">${e(x)}</span>`)).join(' › ')}</span>${c.flags.map((f) => `<span class="s">${tag(f.k === 'typo' ? 'Source typo' : 'Duplicate code', 'bad')} ${e(f.t)}</span>`).join('')}</div>`).join('')}`).join('')}`;
  }

  function vTrailers() {
    const mine = S.moments || [];
    const mcard = (m, mine1) => {
      const v = VM[m.video];
      const link = v && v.yt && m.ts != null ? `<a class="btn sm teal" href="${ytLink(v.yt, m.ts)}" target="_blank" rel="noopener noreferrer">Jump to ${Math.floor(m.ts / 60)}:${String(m.ts % 60).padStart(2, '0')}</a>` : v && v.yt ? `<a class="btn sm" href="${ytLink(v.yt)}" target="_blank" rel="noopener noreferrer">Open video</a> ${tag('Timestamp not stated')}` : `<a class="btn sm" href="${e(v ? v.page : '#')}" target="_blank" rel="noopener noreferrer">Open on Rockstar's site</a> ${tag('Timestamp not stated')}`;
      return `<div class="card"><span class="t">${e(m.n)}</span><span class="s">${e(v ? v.n : '')} · ${tag(m.kind || 'Your note', m.kind ? 'warn' : 'pink')}</span><span class="s">${e(m.note || '')}</span><span class="s">${link}${mine1 ? ` <button class="btn sm" type="button" data-delm="${m.id}">Delete</button>` : ''}</span>${(m.src || []).map((s) => `<span class="s">${srcLink(s)}</span>`).join('')}${(m.attach || []).map((a) => GM[a] ? `<span class="s"><a href="#/m/${a}">${e(GM[a].n)}</a></span>` : '').join('')}</div>`;
    };
    return `<h1>Trailer Detective</h1>
    <p class="mut sm">No source I read gives timestamps for these moments. Where that is true, the card says so. Add your own with a time and the link jumps there.</p>
    <h2>Official videos</h2>${LF.videos.map((v) => `<div class="card"><span class="t">${e(v.n)}</span><span class="s">Length: ${e(v.dur)}</span><span class="s">${v.yt ? `<a class="btn sm" href="${ytLink(v.yt)}" target="_blank" rel="noopener noreferrer">Watch on YouTube</a>` : `<a class="btn sm" href="${e(v.page)}" target="_blank" rel="noopener noreferrer">Open on Rockstar's site</a>`}</span><span class="s mut">${e(v.src)}</span></div>`).join('')}
    <h2>Moments fans reported</h2>${LF.moments.map((m) => mcard(m)).join('')}
    <h2>Your moments</h2>${mine.map((m) => mcard(m, 1)).join('') || '<p class="mut">None yet.</p>'}
    <form id="mform" class="box"><h3>Add a moment</h3>
      <label class="f" for="mv">Video</label><select id="mv">${LF.videos.filter((v) => v.yt).map((v) => `<option value="${v.id}">${e(v.n)}</option>`).join('')}</select>
      <label class="f" for="mt">Time (m:ss)</label><input type="text" id="mt" inputmode="numeric" placeholder="1:07">
      <label class="f" for="mn">What you saw</label><input type="text" id="mn" placeholder="Short note">
      <div class="row"><button class="btn pri" type="submit">Save moment</button></div></form>`;
  }

  function vTheories() {
    const mine = S.theories || [];
    return `<h1>Fan theories</h1><div class="box warn"><h3>Not facts</h3><p>These are guesses. Each shows where it came from and what supports it. Where I never found the original, the entry says so.</p></div>
    ${LF.theories.map((t) => `<div class="card"><span class="t">${t.spoiler ? sp(e(t.n), 'Hidden (story spoiler). Tap to show', 'th-' + t.id) : e(t.n)}</span><span class="s">${tag(t.label, 'warn')}${t.outdated ? tag('Outdated', 'bad') : ''}</span>
      <span class="s">${t.spoiler ? sp(e(t.claim), 'Show claim', 'thc-' + t.id) : e(t.claim)}</span>
      <span class="s"><b>Evidence:</b></span><ul>${t.evidence.map((x) => `<li>${e(x)}</li>`).join('')}</ul>
      <span class="s"><b>Against:</b></span><ul>${t.against.map((x) => `<li>${e(x)}</li>`).join('')}</ul>
      <span class="s">${(t.src || []).length ? (t.src.map(srcLink).join('')) : `<b>Source:</b> ${e(t.missing || 'not captured')}`}</span></div>`).join('')}
    <h2>My private theories</h2>${mine.map((t, i) => `<div class="card"><span class="t">${e(t.n)}</span><span class="s">${e(t.b)}</span><button class="btn sm" type="button" data-delth="${i}">Delete</button></div>`).join('') || '<p class="mut">None yet.</p>'}
    <form id="thform" class="box"><h3>Add a theory</h3><label class="f" for="thn">Title</label><input type="text" id="thn"><label class="f" for="thb">Evidence and source</label><textarea id="thb"></textarea><div class="row"><button class="btn pri" type="submit">Save</button></div></form>`;
  }

  function vVehicles() {
    return `<h1>Vehicles</h1>${LF.vehicles.map((v) => `<div class="card"><span class="t">${e(v.n)}</span><span class="s">${e(v.note)}</span>${v.items.length ? `<ul>${v.items.map((i) => `<li>${e(i)}</li>`).join('')}</ul>` : ''}<span class="s">${v.g && GM[v.g] ? `<a href="#/m/${v.g}">${e(GM[v.g].n)} guide</a>` : ''}${(v.tr || []).map((t) => TM[t] ? ` · <a href="#/t/${t}">${e(TM[t].n)}</a>` : '').join('')}</span></div>`).join('')}`;
  }
  function vActivities() {
    return `<h1>Activities</h1>${LF.activities.map((a) => `<div class="card"><span class="t">${e(a.n)}</span><span class="s">${e(a.note)}</span>${a.g.map((g) => GM[g] ? `<span class="s"><a href="#/m/${g}">${e(GM[g].n)}</a></span>` : '').join('')}${(a.tr || []).map((t) => TM[t] ? `<span class="s">Trick: <a href="#/t/${t}">${e(TM[t].n)}</a></span>` : '').join('')}</div>`).join('')}`;
  }
  function colItems(c) {
    const vm = { 'co-randy': 'vg-randy', 'co-moses': 'vg-moses', 'co-wyman': 'vg-wyman' };
    if (vm[c.id]) return LF.vehicles.find((v) => v.id === vm[c.id]).items.map((x) => x.replace(/ \(\$.*$/, ''));
    if (c.items.length === c.total) return c.items;
    return Array.from({ length: c.total }, (_, i) => '#' + (i + 1));
  }
  function vCollect() {
    return `<h1>Collectibles</h1><p class="mut sm">Tick items as you find them. Saved on this device.</p>${LF.collectibles.map((c) => {
      const items = colItems(c), have = items.filter((x) => (S.col[c.id] || {})[x]).length;
      return `<div class="card"><span class="t">${e(c.n)}</span><span class="s">${have} of ${c.total} found${c.count_note ? ' · ' + e(c.count_note) : ''}</span><div class="prog"><i style="width:${pct(have, c.total)}%"></i></div><span class="s">${e(c.note)}</span>
      ${items.map((x) => `<label class="s" style="display:flex;align-items:center;gap:10px;min-height:44px"><input type="checkbox" style="width:26px;height:26px;accent-color:var(--teal)" data-col="${c.id}|${e(x)}"${(S.col[c.id] || {})[x] ? ' checked' : ''}> ${e(x)}</label>`).join('')}
      <span class="s">${c.g && GM[c.g] ? `<a href="#/m/${c.g}">${e(GM[c.g].n)} guide</a>` : ''}</span></div>`;
    }).join('')}`;
  }
  function vMusic() {
    const m = LF.music;
    return `<h1>Music and radio</h1><div class="box warn"><h3>Stub page</h3><p>${e(m.note)}</p></div><ul>${m.facts.map((f) => `<li>${e(f)}</li>`).join('')}</ul><h2>Missing</h2><ul>${m.missing.map((f) => `<li>${e(f)}</li>`).join('')}</ul><h2>Source</h2><ul>${m.src.map((s) => `<li>${srcLink(s)}</li>`).join('')}</ul>`;
  }

  function vMore() {
    const grp = [['Look things up', [['#/places', 'Places', 'What is near me'], ['#/chars', 'Characters', 'Who gives which missions'], ['#/vehicles', 'Vehicles', 'Steal lists and rebuilds']]],
      ['Track things', [['#/collect', 'Collectibles', 'Tick them off'], ['#/activities', 'Activities', 'Fishing, diving, hunting, racing']]],
      ['Reference', [['#/cheats', 'Cheats', 'Unverified list'], ['#/trailers', 'Trailer Detective', 'Official videos'], ['#/theories', 'Fan theories', 'Labeled guesses'], ['#/music', 'Music', 'Stub'], ['#/coverage', 'Sources and gaps', 'What I read, what is missing']]]];
    return `<h1>Wiki</h1>${grp.map((g) => `<h2>${g[0]}</h2>${g[1].map((x) => `<a class="card" href="${x[0]}"><span class="t">${x[1]}</span><span class="s">${x[2]}</span></a>`).join('')}`).join('')}`;
  }

  function vCoverage() {
    const C = LF.coverage;
    const rows = LF.guides.slice().sort((a, b) => a.st.localeCompare(b.st) || a.n.localeCompare(b.n));
    return `<h1>Sources and gaps</h1><p class="mut">Checked ${e(LF.CHECKED)}. Guides: ${rows.filter((g) => g.st === 'complete').length} complete, ${rows.filter((g) => g.st === 'partial').length} partial, ${rows.filter((g) => g.st === 'stub').length} stub.</p>
    <div class="box warn"><h3>What I did not do</h3><ul><li>I tested no mission, trick, glitch or cheat in the game.</li><li>No map pins. Location text comes from the sources.</li><li>No trailer timestamps came from any source.</li></ul></div>
    <h2>Sources I read</h2><ul>${C.sourcesRead.map((s) => `<li><a href="${e(s.u)}" target="_blank" rel="noopener noreferrer">${e(s.l)}</a><span class="tip">${e(s.use)}</span></li>`).join('')}</ul>
    <h2>Sources I could not read</h2><ul>${C.blocked.map((b) => `<li>${e(b)}</li>`).join('')}</ul>
    <h2>Guides with open questions</h2>${rows.filter((g) => g.st !== 'complete').map((g) => `<a class="card" href="#/m/${g.id}"><span class="t">${e(g.n)}</span><span class="s">${tag(ST[g.st][0], ST[g.st][1])}${e((g.miss || []).join(' '))}</span></a>`).join('')}`;
  }

  function vFiles() {
    const bms = Object.keys(S.bm).filter((k) => S.bm[k]);
    const resolveBm = (k) => {
      const [t, id] = [k.slice(0, 1), k.slice(2)];
      if (t === 'm' && GM[id]) return [GM[id].n, '#/m/' + id, 'Mission'];
      if (t === 't' && TM[id]) return [TM[id].n, '#/t/' + id, TM[id].type === 'glitch' ? 'Glitch' : 'Trick'];
      if (t === 'p' && PM[id]) return [PM[id].n, '#/p/' + id, 'Place'];
      if (t === 'c' && CM[id]) return [CM[id].n, '#/c/' + id, 'Character'];
      return [k, '#/', 'Missing entry'];
    };
    const prog = LF.guides.filter((g) => stepsDone(g) || S.done[g.id] || S.notes[g.id]);
    return `<h1>My Files</h1>
    <h2>Bookmarks</h2>${bms.map((k) => { const r = resolveBm(k); return `<a class="card" href="${r[1]}"><span class="t">${e(r[0])}</span><span class="s">${tag(r[2])}</span></a>`; }).join('') || '<p class="mut">Nothing bookmarked. Tap Bookmark on any guide or trick.</p>'}
    <h2>Progress</h2>${prog.map(missionCard).join('') || '<p class="mut">No steps checked yet.</p>'}
    <h2>Quick notes</h2><textarea data-free="1" placeholder="Anything. Saved on this device.">${e(S.free || '')}</textarea>
    <h2>Mission notes</h2>${LF.guides.filter((g) => S.notes[g.id]).map((g) => `<a class="card" href="#/m/${g.id}"><span class="t">${e(g.n)}</span><span class="s">${e(S.notes[g.id].slice(0, 140))}</span></a>`).join('') || '<p class="mut">None.</p>'}
    <h2>Back up</h2><p class="sm mut">${persisted ? 'Progress saves in this browser.' : 'Storage is blocked here. Export to keep it.'}</p>
    <div class="row"><button class="btn" type="button" data-act="export">Export</button><button class="btn" type="button" data-act="import">Import</button><button class="btn" type="button" data-act="reset">Reset all</button></div>
    <textarea id="xfer" placeholder="Export text appears here. Paste an export here, then tap Import."></textarea>`;
  }

  function vSearch(q) {
    const r = search(q.q || '');
    const tabsMsg = q.q ? `<p class="sm mut">${r.length} results for "${e(q.q)}". Spoilers stay hidden.</p>` : '<p class="mut">Type a landmark, character, mission, trick or half-remembered detail.</p>';
    return `<h1>Search</h1>${tabsMsg}${r.map((it) => `<a class="card" href="${it.hash}"><span class="t">${e(it.title)}</span><span class="s">${tag(it.type, 'teal')} ${e(it.sub || '')}</span></a>`).join('') || (q.q ? '<p class="empty">No match. Try fewer words or another spelling.</p>' : '')}`;
  }
  function nf() { return '<h1>Not found</h1><p>That page does not exist. Search above, or go <a href="#/">home</a>.</p>'; }

  /* ---------- router ---------- */
  function parse() {
    const h = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = h.split('?');
    const q = {};
    (qs || '').split('&').forEach((p) => { if (p) { const [k, v] = p.split('='); q[decodeURIComponent(k)] = decodeURIComponent((v || '').replace(/\+/g, ' ')); } });
    return { parts: path.split('/').filter(Boolean), q };
  }
  const ROUTES = {
    '': vHome, missions: vMissions, tricks: vTricks, cheats: vCheats, trailers: vTrailers, theories: vTheories, places: vPlaces, chars: vChars, vehicles: vVehicles,
    activities: vActivities, collect: vCollect, music: vMusic, more: vMore, wiki: vMore, coverage: vCoverage, files: vFiles, search: vSearch
  };
  const DET = { m: vMission, t: vTrick, p: vPlace, c: vChar };
  const TABOF = { '': 'play', missions: 'missions', m: 'missions', tricks: 'tricks', t: 'tricks', files: 'files' };
  function render() {
    const { parts, q } = parse();
    let [a, b] = parts; a = a || '';
    if (b) b = AL[b] || b;
    let html;
    try { html = DET[a] && b ? DET[a](b) : ROUTES[a] ? ROUTES[a](q) : nf(); } catch (err) { html = `<h1>Something broke</h1><p>${e(err.message)}</p>`; console.error(err); }
    if (DET[a] && b) html = '<button class="btn sm" type="button" data-act="back">‹ Back</button>' + html;
    $('#view').innerHTML = html;
    document.body.classList.toggle('home', a === '');
    $$('#tabs a').forEach((x) => x.classList.toggle('on', x.dataset.t === (TABOF[a] || 'wiki')));
    if (a === 'search') { const i = $('#q'); if (i.value !== (q.q || '')) i.value = q.q || ''; } else if ($('#q') !== document.activeElement) $('#q').value = '';
    $$('[data-sp]').forEach((b2) => { if (REV[b2.dataset.sp]) b2.setAttribute('aria-expanded', 'true'); });
    if (!window.__keepScroll) window.scrollTo(0, 0);
    window.__keepScroll = false;
  }
  function rerender() { window.__keepScroll = true; const y = window.scrollY; render(); window.scrollTo(0, y); }
  function setQ(patch) { const { parts, q } = parse(); Object.assign(q, patch); Object.keys(q).forEach((k) => { if (q[k] === '' || q[k] == null || q[k] === false) delete q[k]; }); const s = Object.keys(q).map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(q[k])).join('&'); window.__keepScroll = true; const nh = '#/' + parts.join('/') + (s ? '?' + s : ''); if (location.hash === nh) rerender(); else location.hash = nh; }

  /* ---------- events ---------- */
  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-ch],[data-seen],[data-jump],[data-sp],[data-bm],[data-done],[data-act],[data-delm],[data-delth],[data-fh],[data-fh2]');
    if (!t) return;
    if (t.dataset.ch != null) { S.ch = +t.dataset.ch; save(); rerender(); return; }
    if (t.dataset.seen) { const k = t.dataset.seen; if (S.seen[k]) delete S.seen[k]; else S.seen[k] = Date.now(); save(); rerender(); return; }
    if (t.dataset.jump) { const el = document.getElementById(t.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (t.dataset.sp) { const k = t.dataset.sp; REV[k] = true; const w = t.closest('.sp'); w.classList.add('open'); t.setAttribute('aria-expanded', 'true'); return; }
    if (t.dataset.bm) { const k = t.dataset.bm; if (S.bm[k]) delete S.bm[k]; else S.bm[k] = 1; save(); rerender(); return; }
    if (t.dataset.done) { const id = t.dataset.done; if (S.done[id]) delete S.done[id]; else S.done[id] = 1; save(); rerender(); return; }
    if (t.dataset.delm) { S.moments = S.moments.filter((m) => m.id !== t.dataset.delm); save(); rerender(); return; }
    if (t.dataset.delth) { S.theories.splice(+t.dataset.delth, 1); save(); rerender(); return; }
    if (t.dataset.fh) { setQ({ hide: parse().q.hide ? '' : '1' }); return; }
    if (t.dataset.fh2) { setQ({ hidep: parse().q.hidep ? '' : '1' }); return; }
    const a = t.dataset.act;
    if (a === 'surprise') { const pool = LF.guides.filter((g) => !g.nameSpoil && !S.done[g.id]); const g = pool[Math.floor(Math.random() * pool.length)] || LF.guides[0]; location.hash = '#/m/' + g.id; }
    if (a === 'back') { if (history.length > 1) history.back(); else location.hash = '#/'; }
    if (a === 'export') { $('#xfer').value = JSON.stringify(S); }
    if (a === 'import') { try { const o = JSON.parse($('#xfer').value); Object.keys(S).forEach((k) => { if (k in o) S[k] = o[k]; }); save(); rerender(); } catch (_) { alert('That text is not a valid export.'); } }
    if (a === 'reset') { if (confirm('Delete all bookmarks, notes and progress on this device?')) { Object.assign(S, { bm: {}, steps: {}, done: {}, notes: {}, free: '', theories: [], col: {}, moments: [], ver: '', ch: 0, seen: {} }); save(); rerender(); } }
  });
  document.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.dataset.step) { const [g, s] = t.dataset.step.split('|'); (S.steps[g] = S.steps[g] || {})[s] = t.checked ? 1 : 0; save(); rerender(); return; }
    if (t.dataset.col) { const [c, i] = t.dataset.col.split('|'); (S.col[c] = S.col[c] || {})[i] = t.checked ? 1 : 0; save(); rerender(); return; }
    if (t.dataset.f) { setQ({ [t.dataset.f]: t.value }); return; }
    if (t.dataset.fv) { S.ver = t.value; save(); setQ({ ver: '' }); rerender(); return; }
  });
  document.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.dataset.note) { if (t.value) S.notes[t.dataset.note] = t.value; else delete S.notes[t.dataset.note]; save(); }
    if (t.dataset.free) { S.free = t.value; save(); }
    if (t.dataset.fq) { clearTimeout(t._tm); t._tm = setTimeout(() => { setQ({ tq: t.value }); const i = $('#tq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); }
  });
  document.addEventListener('submit', (ev) => {
    const f = ev.target;
    if (f.id === 'mform') {
      ev.preventDefault();
      const m = /^(\d+):(\d{1,2})$/.exec($('#mt').value.trim()), n = $('#mn').value.trim();
      if (!m || !n) { alert('Enter a time like 1:07 and a short note.'); return; }
      S.moments.push({ id: 'um-' + Date.now(), video: $('#mv').value, ts: +m[1] * 60 + +m[2], n, note: '' }); save(); rerender();
    } else if (f.id === 'thform') {
      ev.preventDefault(); const n = $('#thn').value.trim(); if (!n) return;
      S.theories.push({ n, b: $('#thb').value.trim() }); save(); rerender();
    } else if (f.id === 'sform') { ev.preventDefault(); const v = $('#q').value.trim(); if (v) location.hash = '#/search?q=' + encodeURIComponent(v); $('#q').blur(); }
  });
  let qt;
  $('#q').addEventListener('input', (ev) => {
    clearTimeout(qt);
    qt = setTimeout(() => { const v = ev.target.value.trim(); window.__keepScroll = true; if (v) { const nh = '#/search?q=' + encodeURIComponent(v); if (location.hash !== nh) { if (/^#\/search/.test(location.hash)) history.replaceState(null, '', nh), render(); else location.hash = nh; } } else if (/^#\/search/.test(location.hash)) location.hash = '#/'; }, 160);
  });
  window.addEventListener('hashchange', render);

  buildIndex();
  window.LF_APP = { search, resolve, S, save };
  render();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && document.querySelector('link[rel=manifest]')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
