/* =========================================================================
   Deckademy: practice papers (the Papers tab of a topic)
   -------------------------------------------------------------------------
   The student's own topic papers (bought or downloaded topic tests), kept
   privately in their account, never in the app's code: they are someone
   else's work. Each topic can hold up to T.MAX_PRACTICE of them.

     Add a paper      one file for this topic
     Import a folder  many at once: each file is matched to a topic by its
                      name and folders (AS / A2, p1 to p6, the subject), and
                      the student checks the matches before anything uploads
     Start            the paper opens with a countdown from its time limit
                      (read off its cover, e.g. "10 mins", or typed in);
                      Finish, then type the marks from the answers. It is
                      saved as a topical paper, so it counts in progress,
                      and 80% or more ticks the topic.

   The app has no answers for these papers and does not mark them.
   ========================================================================= */

(function (K) {
  'use strict';

  const T = K.track;
  const esc = (s) => K.kit.esc(s);

  let run = null;        // { key, topic, subject, paper, ends, left, finished, saved }
  let clock = null;
  let ctxNow = null;     // { key, topic, subject, body }

  /* ---------- Reading a paper's cover ---------- */
  // "Chemistry 1 hour 6 questions ... Total Marks /64" -> { minutes: 60, questions: 6, marks: 64 }
  function coverInfo(text) {
    const s = String(text || '').replace(/\s+/g, ' ');
    const h = s.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?)\b/i);
    const m = s.match(/(\d+)\s*(?:mins?|minutes)\b/i);
    const minutes = (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0);
    const q = s.match(/(\d+)\s*questions?\b/i);
    const mk = s.match(/total\s*marks?\s*\/?\s*(\d+)/i) || s.match(/\/\s*(\d+)\s*marks?\b/i);
    return { minutes: minutes || null, questions: q ? Number(q[1]) : null, marks: mk ? Number(mk[1]) : null };
  }
  async function infoOf(file) {
    if (!/pdf$/i.test(file.type || '') && !/\.pdf$/i.test(file.name || '')) return {};
    try { return coverInfo(await K.paper.firstPageText(file)); } catch (e) { return {}; }
  }

  /* ---------- Topics a file can go to ---------- */
  const STOP = new Set(['an', 'a', 'the', 'and', 'of', 'to', 'as', 'a2', 'level', 'in', 'for', 'with', 'its']);
  const words = (s) => String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9 ]+/g, ' ')
    .split(' ').filter((w) => w && !STOP.has(w));
  const wordsAll = (s) => words(String(s || '').replace(/[()]/g, ' '));
  function dice(a, b) {
    if (!a.length || !b.length) return 0;
    const B = new Set(b);
    const hit = a.filter((w) => B.has(w) || Array.from(B).some((x) => (x.length > 4 && w.length > 4) && (x.startsWith(w) || w.startsWith(x)))).length;
    return (2 * hit) / (a.length + b.length);
  }

  // Every topic of the student's subjects, at AS and A2 (or their one level)
  function universe() {
    const user = K.store.currentUser();
    if (!user || !K.ui) return [];
    const p = user.profile;
    const C = K.curriculum;
    const levels = p.level === 'as' || p.level === 'a2' ? ['as', 'a2'] : [p.level];
    const out = [];
    K.ui.selectedSubjects(p).forEach((deck) => {
      levels.forEach((lv) => {
        const subj = C.subjectsFor(p.board, lv, p.group).find((x) => x.key === deck.key);
        if (!subj) return;
        subj.topicGroups.forEach((g) => g.topics.forEach((topic) => {
          const key = K.notes.keyOf(p.board, lv, deck.key, g.name, topic);
          if (!K.notes.get(key)) return;
          out.push({ key, topic, group: g.name || '', level: lv, subjectKey: deck.key, subject: subj.name || deck.name });
        }));
      });
    });
    return out;
  }
  const LEVEL_NAME = { as: 'AS', a2: 'A2', o: 'O Level' };

  // Hints from the folders a file sits in: "chemistry/A2/Equilibria.pdf", "math/p3/Vectors.pdf"
  const PAPER_GROUP = { p1: /pure mathematics 1/i, p2: /pure mathematics 2/i, p3: /pure mathematics 3/i, p4: /mechanics/i, p5: /statistics 1/i, p6: /statistics 2/i };
  const PAPER_LEVEL = { p1: 'as', p2: 'as', p4: 'as', p5: 'as', p3: 'a2', p6: 'a2' };
  const SUBJECT_WORDS = {
    math: ['math', 'maths', 'mathematics'], chemistry: ['chemistry', 'chem'], physics: ['physics', 'phys'], cs: ['computer', 'cs', 'computing'],
    psychology: ['psychology', 'psych'], business: ['business'], economics: ['economics', 'econ'], accounting: ['accounting', 'accounts'],
    biology: ['biology', 'bio'], english: ['english'], bangla: ['bangla', 'bengali'], addmath: ['additional']
  };
  function hintsOf(path) {
    const segs = String(path || '').split('/').slice(0, -1).map((x) => x.toLowerCase().trim());
    const h = { level: null, group: null, subject: null };
    segs.forEach((sg) => {
      if (sg === 'as') h.level = 'as';
      if (sg === 'a2' || sg === 'a level' || sg === 'alevel') h.level = 'a2';
      const p = sg.match(/^p(?:aper)?\s*([1-6])$/);
      if (p) { h.group = PAPER_GROUP[`p${p[1]}`]; h.level = h.level || PAPER_LEVEL[`p${p[1]}`]; }
      Object.keys(SUBJECT_WORDS).forEach((k) => { if (SUBJECT_WORDS[k].includes(sg)) h.subject = k; });
    });
    return h;
  }

  // The best topic for a file, or null. Returns { key, topic, ... , score }
  function match(file, path, all) {
    const name = String(file.name || '').replace(/\.[a-z0-9]+$/i, '');
    const h = hintsOf(path || file.webkitRelativePath || file.name);
    const want = words(name);
    let best = null;
    all.forEach((t) => {
      if (h.subject && h.subject !== t.subjectKey) return;
      let sc = Math.max(dice(want, words(t.topic)), dice(want, wordsAll(t.topic)) - 0.1);
      if (sc <= 0) return;
      if (h.level && h.level !== t.level) sc -= 0.3;
      if (h.group) sc += h.group.test(t.group) ? 0.3 : -0.4;
      if (!best || sc > best.score) best = Object.assign({ score: sc }, t);
    });
    return best && best.score >= 0.6 ? best : null;
  }

  /* ---------- Saving a result ---------- */
  // The shared subject a topic's test goes under: "Pure Math 1" for Pure Mathematics 1
  function subjectFor(t) {
    const list = T.subjects().filter((s) => T.deckKeyFor(s.name) === t.subjectKey);
    if (list.length > 1 && K.papers) {
      const part = list.find((s) => { const f = K.papers.partOf(s.name); return f && f(t.group); });
      if (part) return part.name;
    }
    return list.length ? list[0].name : t.subjectName;
  }
  function saveResult(score, outOf) {
    const p = run.paper;
    const parts = run.key.split('/');
    const res = T.saveTest({
      kind: 'topical', subject: subjectFor({ subjectKey: parts[2], group: parts[3] === '-' ? '' : parts[3], subjectName: run.subject }),
      topic: run.topic, score, outOf, day: K.store.dayKey(), improve: `Practice paper: ${p.name}`
    });
    if (!res.ok) return res;
    K.store.saveScore(`${run.key}#hard`, score, outOf);           // the topic's Hard mode best
    let ticked = res.ticked || null;
    if (!ticked && outOf > 0 && (score / outOf) * 100 >= T.AUTO_TICK_PCT && !T.ticksOf()[run.key]) { T.toggleTick(run.key); ticked = { name: run.topic, already: false }; }
    return { ok: true, ticked };
  }

  /* ---------- The tab ---------- */
  const fmtTime = (s) => { const m = Math.floor(s / 60); const r = s % 60; return m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${m}:${String(r).padStart(2, '0')}`; };
  const metaLine = (p) => [p.minutes ? (p.minutes >= 60 && p.minutes % 60 === 0 ? `${p.minutes / 60} hour${p.minutes === 60 ? '' : 's'}` : `${p.minutes} min`) : 'No time limit', p.marks ? `${p.marks} marks` : '', p.questions ? `${p.questions} questions` : ''].filter(Boolean).join(', ');

  function render(body, ctx) {
    ctxNow = Object.assign({}, ctx, { body });
    if (!body.__pp) { body.__pp = true; body.addEventListener('click', onClick); body.addEventListener('change', onChange); body.addEventListener('submit', onSubmit); }
    if (ctxNow.importing) return drawImport();
    if (run && run.key === ctx.key) return drawRun();
    const own = T.studyOf(ctx.key);
    const papers = own.papers;
    const results = T.testsOf().filter((t) => t.kind === 'topical' && /^Practice paper: /.test(t.improve || ''));
    const lastOf = (p) => results.filter((t) => t.improve === `Practice paper: ${p.name}` && t.topic === ctx.topic).sort((a, b) => (b.date || 0) - (a.date || 0))[0];
    const busyElsewhere = run && run.key !== ctx.key;
    body.innerHTML = `
      <div class="pp">
        <div class="own-bar">
          <p class="own-count">${papers.length ? `${papers.length} practice ${papers.length === 1 ? 'paper' : 'papers'}` : 'No practice papers'}</p>
          <div class="pp-adds">
            <label class="btn btn-small btn-ghost pp-add" data-pp-add>Add a paper<input type="file" accept=".pdf,application/pdf,image/*" data-pp-file hidden></label>
            <label class="btn btn-small btn-ghost pp-add">Import a folder<input type="file" data-pp-folder webkitdirectory directory multiple hidden></label>
          </div>
        </div>
        <p class="f-err" data-pp-err role="alert" hidden></p>
        <p class="hint">Your own papers for this topic, kept privately in your account. Start one to do it against the clock, then type your marks from the answers. It saves as a topical paper; 80% or more ticks the topic.</p>
        ${busyElsewhere ? `<p class="notice">You are in the middle of ${esc(run.paper.name)} on ${esc(run.topic)}. Finish it there first.</p>` : ''}
        ${papers.length ? `<ul class="pp-list">${papers.map((p) => {
          const last = lastOf(p);
          return `<li class="pp-item">
            <div class="pp-main"><span class="pp-name">${esc(p.name)}</span><span class="pp-meta">${esc(metaLine(p))}${last ? `, last ${T.pctOf(last)}% (${last.score}/${last.outOf})` : ''}</span></div>
            <div class="pp-acts">
              <button type="button" class="btn btn-primary btn-small" data-pp-start="${esc(p.id)}"${busyElsewhere ? ' disabled' : ''} aria-label="Start ${esc(p.name)}">Start</button>
              <button type="button" class="btn btn-ghost btn-small btn-danger" data-pp-del="${esc(p.id)}" aria-label="Remove ${esc(p.name)}">Remove</button>
            </div>
          </li>`;
        }).join('')}</ul>` : '<p class="own-empty">Add a paper for this topic, or import a whole folder of them at once. Each one is matched to its topic by its name.</p>'}
      </div>`;
  }

  function drawRun() {
    const body = ctxNow.body;
    const p = run.paper;
    const url = K.cloud.fileUrl(p.path);
    const asking = run.finished || run.timeUp;
    body.innerHTML = `
      <div class="pp-run${run.timeUp ? ' is-up' : ''}">
        <div class="pp-sticky">
        <div class="pp-runhead">
          <div><p class="pp-name">${esc(p.name)}</p><p class="pp-meta">${esc(metaLine(p))}</p></div>
          ${run.ends ? `<p class="pp-clock" data-pp-clock role="timer" aria-label="Time left">${run.timeUp ? "Time's up" : fmtTime(run.left)}</p>` : `<p class="pp-clock">${fmtTime(run.left)}</p>`}
        </div>
        ${run.ends ? `<div class="qz-clock" aria-hidden="true"><i data-pp-bar style="width:${run.timeUp ? 0 : (run.left / (p.minutes * 60)) * 100}%"></i></div>` : ''}
        ${asking ? `
          <form class="pp-marks" data-pp-marks novalidate>
            <p class="pp-ask">${run.timeUp ? "Time's up. " : ''}Mark it with the answers, then type your marks.</p>
            <div class="pp-marks-row">
              <label><span class="f-label">Marks</span><input class="f-input f-mini" type="number" name="score" min="0" step="any" inputmode="decimal" data-autofocus></label>
              <span class="slash">out of</span>
              <label><span class="sr-only">Total marks</span><input class="f-input f-mini" type="number" name="outOf" min="1" step="any" inputmode="decimal" value="${p.marks || ''}"></label>
              <button type="submit" class="btn btn-primary btn-small">Save</button>
              <button type="button" class="btn btn-ghost btn-small" data-pp-quit>Don't save</button>
            </div>
            <p class="f-err" data-pp-err role="alert" hidden></p>
          </form>` : `
          <div class="pp-run-acts">
            <button type="button" class="btn btn-primary btn-small" data-pp-finish data-autofocus>Finish</button>
            <button type="button" class="btn btn-ghost btn-small" data-pp-quit>Stop without saving</button>
            <a class="btn btn-ghost btn-small" href="${esc(url)}" target="_blank" rel="noopener">Open in a new tab</a>
          </div>`}
        </div>
        <div class="pp-view" data-pp-view></div>
      </div>`;
    const view = body.querySelector('[data-pp-view]');
    const image = /^image\//.test(p.type || '');
    if (image) view.innerHTML = `<img class="paper-img" src="${esc(url)}" alt="${esc(p.name)}">`;
    else if (navigator.pdfViewerEnabled) view.innerHTML = `<iframe class="paper-frame" src="${esc(url)}#view=FitH" title="${esc(p.name)}"></iframe>`;
    else K.paper.drawInto(url, view);
  }

  function tick() {
    if (!run || !run.ends || run.timeUp) { clearInterval(clock); clock = null; return; }
    const left = Math.max(0, Math.ceil((run.ends - Date.now()) / 1000));
    if (left === run.left) return;
    run.left = left;
    const body = ctxNow && ctxNow.body;
    const el = body && document.contains(body) && ctxNow.key === run.key ? body.querySelector('[data-pp-clock]') : null;
    if (left === 0) {
      run.timeUp = true;
      clearInterval(clock); clock = null;
      if (el) drawRun();
      if (K.ui) K.ui.toast(`Time's up on ${run.paper.name}.`);
      return;
    }
    if (el) {
      el.textContent = fmtTime(left);
      el.classList.toggle('is-low', left <= 60);
      const bar = body.querySelector('[data-pp-bar]');
      if (bar) bar.style.width = `${(left / (run.paper.minutes * 60)) * 100}%`;
    }
  }

  function start(id) {
    const p = T.studyOf(ctxNow.key).papers.find((x) => x.id === id);
    if (!p) return;
    run = { key: ctxNow.key, topic: ctxNow.topic, subject: ctxNow.subject, paper: p, finished: false, timeUp: false };
    if (p.minutes) { run.ends = Date.now() + p.minutes * 60 * 1000; run.left = p.minutes * 60; clock = setInterval(tick, 500); } else run.left = 0;
    drawRun();
    const f = ctxNow.body.querySelector('[data-pp-finish]');
    if (f) f.focus({ preventScroll: true });
  }
  function stop() { clearInterval(clock); clock = null; run = null; }

  /* ---------- Import a folder ---------- */
  let found = null;            // [{ file, path, pick: key|'', include }]
  function readFolder(files) {
    const list = Array.from(files).filter((f) => /\.(pdf|png|jpe?g|webp)$/i.test(f.name));
    if (!list.length) return say('That folder has no PDFs or photos in it.');
    const all = universe();
    found = list.map((file) => {
      const m = match(file, file.webkitRelativePath, all);
      return { file, path: file.webkitRelativePath || file.name, pick: m ? m.key : '', include: Boolean(m) };
    }).sort((a, b) => a.path.localeCompare(b.path));
    ctxNow.importing = true;
    drawImport();
  }
  function drawImport() {
    const body = ctxNow.body;
    const all = universe();
    const bySubject = {};
    all.forEach((t) => { const k = `${t.subject}, ${LEVEL_NAME[t.level] || t.level}`; (bySubject[k] = bySubject[k] || []).push(t); });
    const options = (sel) => `<option value="">No topic (skip)</option>${Object.keys(bySubject).map((g) => `<optgroup label="${esc(g)}">${bySubject[g].map((t) => `<option value="${esc(t.key)}"${t.key === sel ? ' selected' : ''}>${esc(t.group && !/^-$/.test(t.group) ? `${t.topic} (${t.group})` : t.topic)}</option>`).join('')}</optgroup>`).join('')}`;
    const n = found.filter((x) => x.include && x.pick).length;
    body.innerHTML = `
      <div class="pp-import">
        <div class="own-bar"><p class="own-count">${found.length} files, ${n} to import</p></div>
        <p class="hint">Each file is matched to a topic by its name and folders. Check the topics, change any that are wrong, untick ones to leave out. Nothing uploads until you press Import.</p>
        <div class="mt-scroll" tabindex="0" role="region" aria-label="Files to import">
          <table class="mt-table pp-table">
            <thead><tr><th scope="col">Import</th><th scope="col">File</th><th scope="col">Topic</th></tr></thead>
            <tbody>${found.map((x, i) => `
              <tr>
                <td><input type="checkbox" data-pp-inc="${i}"${x.include && x.pick ? ' checked' : ''}${x.pick ? '' : ' disabled'} aria-label="Import ${esc(x.path)}"></td>
                <td class="pp-path">${esc(x.path)}</td>
                <td><label class="sr-only" for="pp-t${i}">Topic for ${esc(x.path)}</label><select id="pp-t${i}" class="f-input" data-pp-pick="${i}">${options(x.pick)}</select></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <p class="f-err" data-pp-err role="alert" hidden></p>
        <p class="pp-progress" data-pp-progress role="status"></p>
        <div class="log-foot">
          <button type="button" class="btn btn-primary" data-pp-go${n ? '' : ' disabled'}>Import ${n} ${n === 1 ? 'paper' : 'papers'}</button>
          <button type="button" class="btn btn-ghost" data-pp-cancel>Cancel</button>
        </div>
      </div>`;
  }
  async function importAll() {
    const body = ctxNow.body;
    const todo = found.filter((x) => x.include && x.pick);
    const prog = body.querySelector('[data-pp-progress]');
    body.querySelectorAll('button, input, select').forEach((el) => { el.disabled = true; });
    let ok = 0, skipped = 0;
    const failed = [];
    for (let i = 0; i < todo.length; i++) {
      const x = todo[i];
      prog.textContent = `Uploading ${i + 1} of ${todo.length}: ${x.file.name}`;
      const meta = await infoOf(x.file);
      const lv = x.pick.split('/')[1];
      const h = hintsOf(x.path);
      const name = x.file.name.replace(/\.[a-z0-9]+$/i, '') + (h.level && h.level !== lv ? ` (${LEVEL_NAME[h.level]})` : '');
      const res = await T.addPracticePaper(x.pick, x.file, Object.assign({ name }, meta));
      if (res.ok) ok++;
      else if (res.same) skipped++;
      else failed.push(`${x.file.name}: ${res.error}`);
    }
    found = null;
    ctxNow.importing = false;
    render(body, ctxNow);
    if (K.ui) K.ui.toast(`Imported ${ok} ${ok === 1 ? 'paper' : 'papers'}${skipped ? `, ${skipped} already there` : ''}.`);
    if (failed.length) say(`Not imported: ${failed.slice(0, 3).join('; ')}${failed.length > 3 ? ` and ${failed.length - 3} more` : ''}.`);
  }

  function say(text) {
    const p = ctxNow && ctxNow.body.querySelector('[data-pp-err]');
    if (p) { p.textContent = text || ''; p.hidden = !text; }
  }

  /* ---------- Events ---------- */
  function onClick(e) {
    if (!ctxNow || !ctxNow.body.querySelector('.pp, .pp-run, .pp-import')) return;
    const s = e.target.closest('[data-pp-start]');
    if (s) return start(s.dataset.ppStart);
    const d = e.target.closest('[data-pp-del]');
    if (d) {
      return K.kit.confirmTwice(d, 'Press again', () => {
        const gone = T.removePracticePaper(ctxNow.key, d.dataset.ppDel);
        render(ctxNow.body, ctxNow);
        if (gone && K.ui) K.ui.toast(`Removed ${gone.name}.`);
      });
    }
    if (e.target.closest('[data-pp-finish]')) { run.finished = true; clearInterval(clock); clock = null; return drawRun(); }
    if (e.target.closest('[data-pp-quit]')) { stop(); return render(ctxNow.body, ctxNow); }
    if (e.target.closest('[data-pp-go]')) return importAll();
    if (e.target.closest('[data-pp-cancel]')) { found = null; ctxNow.importing = false; return render(ctxNow.body, ctxNow); }
  }
  async function onChange(e) {
    if (!ctxNow) return;
    const f = e.target.closest('[data-pp-file]');
    if (f && f.files && f.files[0]) {
      const file = f.files[0];
      f.value = '';
      const label = ctxNow.body.querySelector('[data-pp-add]');
      if (label) { label.classList.add('is-busy'); label.firstChild.textContent = 'Uploading…'; }
      const meta = await infoOf(file);
      const res = await T.addPracticePaper(ctxNow.key, file, meta);
      render(ctxNow.body, ctxNow);
      if (!res.ok) return say(res.error);
      if (!res.paper.minutes && K.ui) K.ui.toast(`Added ${res.paper.name}. Its time limit was not on the cover, so it has no countdown.`);
      else if (K.ui) K.ui.toast(`Added ${res.paper.name}.`);
      return;
    }
    const folder = e.target.closest('[data-pp-folder]');
    if (folder && folder.files) { const files = Array.from(folder.files); folder.value = ''; return readFolder(files); }
    const inc = e.target.closest('[data-pp-inc]');
    if (inc) { found[Number(inc.dataset.ppInc)].include = inc.checked; return redrawImport(); }
    const pick = e.target.closest('[data-pp-pick]');
    if (pick) {
      const x = found[Number(pick.dataset.ppPick)];
      x.pick = pick.value;
      x.include = Boolean(pick.value);
      return redrawImport(pick.id);
    }
  }
  function redrawImport(focusId) {
    const y = ctxNow.body.scrollTop;
    drawImport();
    ctxNow.body.scrollTop = y;
    if (focusId) { const el = document.getElementById(focusId); if (el) el.focus({ preventScroll: true }); }
  }
  function onSubmit(e) {
    const form = e.target.closest('[data-pp-marks]');
    if (!form) return;
    e.preventDefault();
    const score = Number(form.score.value);
    const outOf = Number(form.outOf.value);
    const err = form.querySelector('[data-pp-err]');
    const bad = form.score.value === '' ? 'Type the marks you got.' : !(outOf > 0) ? 'Type the total marks.' : score > outOf ? 'You got more marks than the paper has.' : score < 0 ? 'Marks cannot be below 0.' : '';
    if (bad) { err.textContent = bad; err.hidden = false; return; }
    if (!run.paper.marks || run.paper.marks !== outOf) T.setPracticeMeta(run.key, run.paper.id, { marks: outOf });
    const res = saveResult(score, outOf);
    if (!res.ok) { err.textContent = Object.values(res.errors || {})[0] || 'It could not be saved.'; err.hidden = false; return; }
    const pct = Math.round((score / outOf) * 100);
    stop();
    render(ctxNow.body, ctxNow);
    if (K.ui) K.ui.toast(`Saved ${pct}% as a topical paper.${res.ticked && !res.ticked.already ? ` ${ctxNow.topic} ticked.` : ''}`);
  }

  // Hard mode with a topic's own paper: opens the Papers view and starts it
  function begin(body, ctx, id) {
    render(body, ctx);
    if (!run) start(id);
  }

  K.practice = { render, begin, coverInfo, match, universe, hintsOf, running: () => (run ? { key: run.key, name: run.paper.name } : null) };
})(window.StudyApp);
