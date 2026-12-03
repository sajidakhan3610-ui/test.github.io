'use strict';
/* ===== Config & Question Bank (add questions by pushing objects into Q) ===== */
const KEY = 'fe-assess-v1', DURATION = 120 * 60; // seconds
const SECTIONS = { A: 'HTML Fundamentals', B: 'CSS Fundamentals', C: 'JavaScript', D: 'Coding & Output', E: 'Practical Mini Projects' };
// t: mcq | fill | short | code. m = marks. mcq: o options, a index. fill: a = accepted answers. short: kw = keyword groups, need = groups required.
const Q = [
 {s:'A',t:'mcq',topic:'Semantic HTML',d:'Easy',m:3,q:'Which of these is a semantic HTML5 element?',o:['<div>','<span>','<article>','<b>'],a:2,e:'<article> describes its content (self-contained composition); div and span are generic containers.'},
 {s:'A',t:'mcq',topic:'Inline vs Block',d:'Easy',m:3,q:'True or False: <span> is a block-level element by default.',o:['True','False'],a:1,e:'<span> is inline by default; <div> is block.'},
 {s:'A',t:'fill',topic:'Images',d:'Easy',m:3,q:'The attribute that gives an image a text alternative is ____ .',a:['alt'],e:'The alt attribute supports accessibility and displays if the image fails to load.'},
 {s:'A',t:'mcq',topic:'Forms',d:'Intermediate',m:3,q:'Which input type shows a date picker in modern browsers?',o:['text','date','calendar','datetime-text'],a:1,e:'<input type="date"> provides a native date picker.'},
 {s:'A',t:'short',topic:'div vs semantic',d:'Intermediate',m:3,q:'Explain the difference between <div> and semantic elements such as <header> or <nav>.',kw:[['meaning','semantic','describe','purpose'],['accessib','screen reader','assistive'],['seo','search engine','structure','generic','no meaning']],need:2,e:'div has no meaning; semantic elements convey purpose, helping accessibility, SEO and maintainability.'},
 {s:'B',t:'mcq',topic:'Specificity',d:'Intermediate',m:4,q:'Which selector has the highest specificity?',o:['.box','#box','div','div.box'],a:1,e:'An ID selector outranks classes, which outrank element selectors.'},
 {s:'B',t:'mcq',topic:'Box model',d:'Intermediate',m:4,q:'With box-sizing:content-box, width:100px; padding:10px; border:5px solid, the rendered width is:',o:['100px','110px','130px','115px'],a:2,e:'100 + 2×10 padding + 2×5 border = 130px.'},
 {s:'B',t:'mcq',topic:'Flexbox',d:'Easy',m:4,q:'Which declaration centres flex items along the main axis?',o:['align-items:center','justify-content:center','flex-center:true','text-align:flex'],a:1,e:'justify-content aligns along the main axis; align-items along the cross axis.'},
 {s:'B',t:'fill',topic:'Pseudo-classes',d:'Easy',m:4,q:'The pseudo-class applied while the mouse pointer is over an element is ____ (include the colon).',a:[':hover','hover'],e:':hover matches while the pointer is over the element.'},
 {s:'B',t:'mcq',topic:'Positioning',d:'Intermediate',m:4,q:'An element with position:absolute is positioned relative to:',o:['The viewport always','Its nearest positioned ancestor','Its previous sibling','The <body> only'],a:1,e:'It uses the nearest ancestor with a position other than static, else the initial containing block.'},
 {s:'C',t:'mcq',topic:'Scope',d:'Easy',m:5,q:'Which keyword declares a block-scoped variable that can be reassigned?',o:['var','let','const','function'],a:1,e:'let is block scoped and reassignable; const is block scoped but not reassignable.'},
 {s:'C',t:'mcq',topic:'Data types',d:'Intermediate',m:5,q:'What does console.log(typeof null) print?',o:['null','undefined','object','number'],a:2,e:'A long-standing quirk: typeof null is "object".'},
 {s:'C',t:'mcq',topic:'== vs ===',d:'Intermediate',m:5,q:'What are the results of  "5" == 5  and  "5" === 5  ?',o:['true, true','true, false','false, true','false, false'],a:1,e:'== coerces types; === compares type and value.'},
 {s:'C',t:'fill',topic:'Arrays',d:'Easy',m:5,q:'The array method that adds an element to the END of an array is ____ .',a:['push','push()','.push()'],e:'push() appends and returns the new length.'},
 {s:'C',t:'short',topic:'DOM',d:'Intermediate',m:5,q:'Explain the difference between innerText and innerHTML.',kw:[['html','markup','tags'],['parse','interpret','render'],['text','plain'],['security','xss','inject','safe']],need:3,e:'innerHTML reads/writes HTML markup (parsed, so XSS risk with untrusted input); innerText works with rendered plain text.'},
 {s:'D',t:'fill',topic:'Output-based',d:'Intermediate',m:5,q:'What is the output of:  console.log([1,2,3].map(x => x*2).join("-"))  (type exactly what prints)',a:['2-4-6'],e:'map doubles each value → [2,4,6]; join("-") gives 2-4-6.'},
 {s:'D',t:'code',topic:'JS function',d:'Intermediate',m:15,q:'Write a global JavaScript function isEven(n) that returns true for even numbers and false otherwise.',req:['Function named isEven','isEven(4) → true, isEven(7) → false, isEven(0) → true'],
  starter:'<script>\n  // write isEven here\n</script>',
  checks:[{l:'isEven is a function',p:3,f:'return typeof isEven==="function"'},{l:'isEven(4) === true',p:4,f:'return isEven(4)===true'},{l:'isEven(7) === false',p:4,f:'return isEven(7)===false'},{l:'isEven(0) === true',p:4,f:'return isEven(0)===true'}],e:'Use n % 2 === 0.'},
 {s:'E',t:'code',topic:'Project 1: Profile Card',d:'Easy',m:10,q:'Project 1 – Student Profile Card. Build a responsive profile card with an image, name, designation and description.',req:['<img> with alt text','Name (heading) and description (paragraph)','Styled card (border-radius or box-shadow)','Responsive: include an @media query'],
  starter:'<style>\n  /* style your card */\n</style>\n<div class="card">\n</div>',
  checks:[{l:'Has <img>',p:2,f:'return !!document.querySelector("img")'},{l:'Image has alt',p:1,f:'const i=document.querySelector("img");return !!(i&&i.alt.trim())'},{l:'Heading + paragraph',p:2,f:'return !!document.querySelector("h1,h2,h3")&&!!document.querySelector("p")'},{l:'Card styling',p:2,f:'return /border-radius|box-shadow/.test(src)'},{l:'@media query',p:2,f:'return /@media/.test(src)'},{l:'Enough content (designation + description)',p:1,f:'return document.body.innerText.trim().length>40'}],e:'Visual quality & true responsiveness need manual review.'},
 {s:'E',t:'code',topic:'Project 2: To-Do App',d:'Intermediate',m:10,q:'Project 2 – Interactive To-Do. Add tasks, delete tasks and mark tasks completed using DOM manipulation and event listeners.',req:['An <input> and <button> to add a task as an <li>','Each task has a delete <button>','Clicking a task toggles a completed style'],
  starter:'<input id="t" placeholder="New task">\n<button id="add">Add</button>\n<ul id="list"></ul>\n<script>\n  // your code\n</script>',
  checks:[{l:'Adding a task renders an <li>',p:3,f:'const i=document.querySelector("input"),b=document.querySelector("button");if(!i||!b)return false;i.value="Task A";b.click();return document.querySelectorAll("li").length>0&&document.body.textContent.includes("Task A")'},{l:'Delete button removes a task',p:3,f:'const li=document.querySelector("li"),d=li&&li.querySelector("button");if(!d)return false;const n=document.querySelectorAll("li").length;d.click();return document.querySelectorAll("li").length<n'},{l:'Completed toggle in code',p:2,f:'return /classList|toggle|line-through|completed|done/i.test(src)'},{l:'Uses addEventListener',p:2,f:'return /addEventListener|onclick/.test(src)'}],e:'Code quality and UX need manual review.'}
];
Q.forEach((q, i) => q.id = i);
const maxMarks = s => Q.filter(q => !s || q.s === s).reduce((a, q) => a + q.m, 0);

/* ===== State ===== */
let S = null, tick = null, busy = false;
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = s => { s = Math.max(0, s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return `${h ? h + ':' : ''}${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

function saveProgress() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn('Save failed', e); } }
function restoreProgress() { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && Array.isArray(r.visited) ? r : null; } catch (e) { return null; } }
const remaining = () => Math.ceil((S.endAt - Date.now()) / 1000);

/* ===== Dashboard ===== */
function initializeAssessment() {
  S = restoreProgress();
  if (S && S.result) return renderResults();
  if (S && S.started) { startTimer(); return renderQuestion(); }
  S = null; renderHome();
}
function renderHome() {
  $('#timer').hidden = true;
  app.innerHTML = `<section class="card hero"><h1>Frontend Development Skills Assessment</h1><p>HTML • CSS • JavaScript — Beginner to Intermediate</p></section>
  <div class="card"><div class="grid">
   <div class="stat"><small>Duration</small><b>120 min</b></div><div class="stat"><small>Questions</small><b>${Q.length}</b></div>
   <div class="stat"><small>Maximum marks</small><b>${maxMarks()}</b></div><div class="stat"><small>Difficulty</small><b>Beginner–Intermediate</b></div></div></div>
  <div class="card"><h3>Assessment structure</h3><table><tr><th>Section</th><th>Topic</th><th class="r">Marks</th></tr>
   ${Object.keys(SECTIONS).map(k => `<tr><td>${k}</td><td>${SECTIONS[k]}</td><td class="r">${maxMarks(k)}</td></tr>`).join('')}
   <tr><th></th><th>Total</th><th class="r">${maxMarks()}</th></tr></table></div>
  <div class="card"><h3>Instructions</h3><ol>${['Read every question carefully.','Answer all questions.','You can navigate between questions.','You can mark questions for review.','Your progress is automatically saved.','You cannot change answers after final submission.','The examination submits automatically when time expires.','Practical projects are scored by rubric checks; some criteria need manual review.','Do not refresh or close the examination unnecessarily.'].map(i => `<li>${i}</li>`).join('')}</ol></div>
  <div class="card"><label for="nm"><b>Student name</b></label><input type="text" id="nm" maxlength="60" placeholder="Enter your full name"><p id="err" class="bad"></p>
   <button class="btn" id="go">Start Assessment</button></div>`;
}
function startAssessment() {
  const name = $('#nm').value.trim();
  if (!name) { $('#err').textContent = 'Please enter your name to begin.'; $('#nm').focus(); return; }
  S = { name, started: Date.now(), endAt: Date.now() + DURATION * 1000, cur: 0, ans: {}, marked: [], visited: [0], result: null };
  saveProgress(); startTimer(); renderQuestion();
}

/* ===== Timer ===== */
function startTimer() {
  clearInterval(tick); const el = $('#timer'); el.hidden = false;
  const upd = () => {
    const r = remaining(); el.textContent = '⏱ ' + fmt(r);
    el.className = 'timer' + (r <= 300 ? ' c' : r <= 900 ? ' w' : '');
    const b = $('#banner'); b.hidden = r > 900 || S.result;
    b.className = 'banner' + (r <= 300 ? ' c' : ''); b.textContent = r <= 300 ? '⚠ Critical: less than 5 minutes remaining!' : '⚠ Warning: 15 minutes or less remaining.';
    if (r <= 0) { clearInterval(tick); submitAssessment(true); }
  };
  upd(); tick = setInterval(upd, 1000);
}

/* ===== Question state ===== */
function isAnswered(i) {
  const q = Q[i], v = S.ans[i];
  if (q.t === 'mcq') return Number.isInteger(v);
  if (q.t === 'code') return typeof v === 'string' && v.trim() !== '' && v.trim() !== q.starter.trim();
  return typeof v === 'string' && v.trim() !== '';
}
function stateOf(i) {
  const a = isAnswered(i), m = S.marked.includes(i);
  if (!S.visited.includes(i)) return 'nv';
  return a && m ? 'am' : m ? 'mr' : a ? 'an' : 'na';
}

/* ===== Render question ===== */
function renderQuestion() {
  const i = S.cur, q = Q[i]; if (!S.visited.includes(i)) S.visited.push(i);
  let body = '';
  if (q.t === 'mcq') body = q.o.map((o, k) => `<label class="opt ${S.ans[i] === k ? 'sel' : ''}"><input type="radio" name="o" value="${k}" ${S.ans[i] === k ? 'checked' : ''}> ${esc(o)}</label>`).join('');
  else if (q.t === 'fill') body = `<input type="text" id="ans" value="${esc(S.ans[i] || '')}" placeholder="Type your answer" autocomplete="off">`;
  else if (q.t === 'short') body = `<textarea id="ans" rows="5" placeholder="Write your answer…">${esc(S.ans[i] || '')}</textarea><div class="note">Written answers receive an <b>estimated</b> keyword-based score; it cannot judge full meaning.</div>`;
  else body = `<ul>${q.req.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
    <div class="split"><div><b>Your code</b> (HTML + CSS + JS in one file)<textarea id="code" class="code" spellcheck="false">${esc(S.ans[i] ?? q.starter)}</textarea>
    <div class="row" style="margin-top:8px"><button class="btn" data-a="run">▶ Run Code</button><button class="btn g" data-a="reset">Reset</button><button class="btn g" data-a="clear">Clear</button></div></div>
    <div><b>Output preview</b><iframe class="pv" id="pv" sandbox="allow-scripts" title="Preview"></iframe></div></div>
    <div class="note">▶ Run Code is a <b>preview only</b> and is not graded. Your code is evaluated against the checks only at final submission.</div>`;
  app.innerHTML = `<div class="exam"><section class="card"><div class="row sp"><div><span class="tag">Section ${q.s}</span><span class="tag">${esc(q.topic)}</span><span class="tag">${q.d}</span></div><b>${q.m} marks</b></div>
    <h3>Q${i + 1}. ${esc(q.q)}</h3>${body}
    <div class="row sp" style="margin-top:18px"><div class="row"><button class="btn g" data-a="prev" ${i === 0 ? 'disabled' : ''}>← Previous</button><button class="btn g" data-a="next" ${i === Q.length - 1 ? 'disabled' : ''}>Next →</button></div>
    <div class="row"><button class="btn w" data-a="mark">${S.marked.includes(i) ? '★ Unmark review' : '☆ Mark for review'}</button><button class="btn d" data-a="submit">Submit Assessment</button></div></div></section>
    <aside class="card"><b>Question palette</b><div class="pal" style="margin-top:10px">${Q.map((_, k) => `<button data-j="${k}" class="${stateOf(k)} ${k === i ? 'cur' : ''}">${k + 1}</button>`).join('')}</div>
    <div class="leg"><i></i>Not visited <i style="background:#fecaca"></i>Not answered <i style="background:#bbf7d0"></i>Answered<br><i style="background:#ddd6fe"></i>Marked <i style="background:#ddd6fe;outline:2px solid #16a34a"></i>Answered + marked</div>
    <p class="leg">Answered: ${Q.filter((_, k) => isAnswered(k)).length}/${Q.length}</p></aside></div>`;
  saveProgress(); if (q.t === 'code') runPreview();
}
function runPreview() { const c = $('#code'), f = $('#pv'); if (c && f) f.srcdoc = c.value; }
function navigateQuestion(n) { if (n >= 0 && n < Q.length) { S.cur = n; renderQuestion(); } }
function selectAnswer(v) { S.ans[S.cur] = v; saveProgress(); }
function markForReview() { const i = S.cur, k = S.marked.indexOf(i); k < 0 ? S.marked.push(i) : S.marked.splice(k, 1); renderQuestion(); }

/* One delegated set of listeners (registered once → no duplicates) */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a],[data-j],#go,[data-r]'); if (!b || busy) return;
  if (b.id === 'go') return startAssessment();
  if (b.dataset.r) return ({ print: () => window.print(), review: () => $('#review').scrollIntoView({ behavior: 'smooth' }), retake: retake })[b.dataset.r]();
  if (!S || S.result) return;
  if (b.dataset.j) return navigateQuestion(+b.dataset.j);
  const a = b.dataset.a, c = $('#code');
  if (a === 'prev') navigateQuestion(S.cur - 1); else if (a === 'next') navigateQuestion(S.cur + 1);
  else if (a === 'mark') markForReview(); else if (a === 'submit') submitAssessment(false);
  else if (a === 'run') runPreview();
  else if (a === 'reset') { c.value = Q[S.cur].starter; S.ans[S.cur] = c.value; renderQuestion(); }
  else if (a === 'clear') { c.value = ''; S.ans[S.cur] = ''; renderQuestion(); }
});
document.addEventListener('change', e => { if (e.target.name === 'o' && S && !S.result) { selectAnswer(+e.target.value); renderQuestion(); } });
document.addEventListener('input', e => {
  if (!S || S.result) return;
  if (e.target.id === 'ans' || e.target.id === 'code') { S.ans[S.cur] = e.target.value; saveProgress(); }
});
document.addEventListener('keydown', e => { if (e.target.id === 'code' && e.key === 'Tab') { e.preventDefault(); const t = e.target, p = t.selectionStart; t.setRangeText('  ', p, t.selectionEnd, 'end'); S.ans[S.cur] = t.value; } });

/* ===== Evaluation ===== */
function evaluateMCQs(q, v) { return Number.isInteger(v) ? { got: v === q.a ? q.m : 0, st: v === q.a ? 'correct' : 'wrong', note: `Your answer: ${esc(q.o[v])}`, ca: q.o[q.a] } : { got: 0, st: 'blank', note: 'Not answered', ca: q.o[q.a] }; }
function evaluateFill(q, v) {
  const n = x => String(x).trim().toLowerCase().replace(/\s+/g, ' '), ok = typeof v === 'string' && v.trim() && q.a.some(a => n(a) === n(v));
  return { got: ok ? q.m : 0, st: !v || !v.trim() ? 'blank' : ok ? 'correct' : 'wrong', note: `Your answer: ${esc(v || '—')}`, ca: q.a[0] };
}
function evaluateWrittenAnswers(q, v) {
  const t = String(v || '').toLowerCase(); if (!t.trim()) return { got: 0, st: 'blank', note: 'Not answered', ca: q.e };
  const hits = q.kw.filter(g => g.some(k => t.includes(k))).length, f = Math.min(1, hits / q.need), got = Math.round(q.m * f * 2) / 2;
  return { got, st: f === 1 ? 'correct' : f > 0 ? 'partial' : 'wrong', note: `Estimated score (keyword match, ${hits}/${q.need} concepts found) — manual review recommended.`, ca: q.e };
}
function evalCode(q, code) { // runs checks inside a sandboxed iframe (no same-origin) and receives results via postMessage
  return new Promise(res => {
    const f = document.createElement('iframe'), id = Math.random().toString(36).slice(2);
    f.sandbox = 'allow-scripts'; f.style.display = 'none';
    const done = r => { removeEventListener('message', h); clearTimeout(t); f.remove(); res(r); };
    const h = e => { if (e.source === f.contentWindow && e.data && e.data.id === id) done(e.data.r); };
    const t = setTimeout(() => done(q.checks.map(() => false)), 4000);
    addEventListener('message', h);
    const data = JSON.stringify({ c: q.checks, s: code, id }).replace(/</g, '\\u003c');
    f.srcdoc = code + `<script>addEventListener('load',()=>setTimeout(()=>{const D=${data},r=[];for(const c of D.c){let ok=false;try{ok=!!new Function('src',c.f)(D.s)}catch(e){}r.push(ok)}parent.postMessage({id:D.id,r},'*')},80))<\/script>`;
    document.body.appendChild(f);
  });
}
async function evaluateCodingAnswers(q, v) {
  if (!isAnswered(q.id)) return { got: 0, st: 'blank', note: 'Not answered', ca: q.e };
  const r = await evalCode(q, v), got = q.checks.reduce((a, c, k) => a + (r[k] ? c.p : 0), 0);
  return { got, st: got === q.m ? 'correct' : got > 0 ? 'partial' : 'wrong', ca: q.e,
    note: q.checks.map((c, k) => `${r[k] ? '✔' : '✘'} ${esc(c.l)} (${c.p})`).join('<br>') + (q.s === 'E' ? '<br><i>Manual review needed: visual design, responsiveness quality, code quality.</i>' : '') };
}
async function calculateResults() {
  const items = [];
  for (const q of Q) {
    const v = S.ans[q.id];
    items.push({ q, ...(q.t === 'mcq' ? evaluateMCQs(q, v) : q.t === 'fill' ? evaluateFill(q, v) : q.t === 'short' ? evaluateWrittenAnswers(q, v) : await evaluateCodingAnswers(q, v)), v });
  }
  const total = items.reduce((a, x) => a + x.got, 0), max = maxMarks();
  const sec = Object.keys(SECTIONS).map(k => ({ k, got: items.filter(x => x.q.s === k).reduce((a, x) => a + x.got, 0), max: maxMarks(k) }));
  return { items, total, max, pct: max ? total / max * 100 : 0, sec, correct: items.filter(x => x.st === 'correct').length, wrong: items.filter(x => x.st === 'wrong' || x.st === 'partial').length, blank: items.filter(x => x.st === 'blank').length,
    taken: Math.min(DURATION, Math.round((Date.now() - S.started) / 1000)), date: new Date().toLocaleString() };
}
async function submitAssessment(auto) {
  if (busy || !S || S.result) return;
  if (!auto) { const un = Q.filter((_, k) => !isAnswered(k)).length; if (!confirm(`Submit final answers?\n${un} question(s) unanswered.\nYou cannot change answers after submission.`)) return; }
  busy = true; clearInterval(tick); app.innerHTML = '<div class="card"><h3>Evaluating your answers…</h3></div>';
  try { S.result = await calculateResults(); saveProgress(); } catch (e) { console.error(e); busy = false; alert('Evaluation error – please try again.'); return startTimer(), renderQuestion(); }
  busy = false; renderResults();
}

/* ===== Results ===== */
const level = p => p >= 90 ? 'Excellent' : p >= 75 ? 'Very Good' : p >= 60 ? 'Good' : p >= 40 ? 'Needs Improvement' : 'Beginner – More Practice Required';
function renderResults() {
  const r = S.result; $('#timer').hidden = true; $('#banner').hidden = true;
  const sp = r.sec.map(s => ({ ...s, p: s.max ? s.got / s.max * 100 : 0 })), strong = sp.filter(s => s.p >= 70), weak = sp.filter(s => s.p < 60);
  app.innerHTML = `<section class="card hero"><h1>Assessment Results</h1><p>${esc(S.name)} • ${esc(r.date)}</p></section>
  <div class="card"><div class="row sp"><div><div class="big">${+r.total.toFixed(1)} / ${r.max}</div><b>${r.pct.toFixed(1)}% — ${level(r.pct)}</b></div>
   <div class="grid" style="flex:1;min-width:260px"><div class="stat"><small>Correct</small><b class="ok">${r.correct}</b></div><div class="stat"><small>Incorrect/partial</small><b class="bad">${r.wrong}</b></div><div class="stat"><small>Unanswered</small><b>${r.blank}</b></div><div class="stat"><small>Time taken</small><b>${fmt(r.taken)}</b></div></div></div>
   <p class="note">Short answers and projects are <b>automated estimates</b>. Criteria that can't be reliably checked in the browser are flagged for manual review.</p></div>
  <div class="card"><h3>Section-wise performance</h3>${sp.map(s => `<div style="margin:12px 0"><div class="row sp"><span>${s.k}. ${SECTIONS[s.k]}</span><b>${+s.got.toFixed(1)}/${s.max}</b></div><div class="bar"><i style="width:${s.p}%"></i></div></div>`).join('')}</div>
  <div class="card"><h3>Strengths & recommendations</h3><p><b class="ok">Strengths:</b> ${strong.map(s => SECTIONS[s.k]).join(', ') || 'None yet — keep practising!'}</p>
   <p><b class="warn">Needs improvement:</b> ${weak.map(s => SECTIONS[s.k]).join(', ') || 'None — great work!'}</p>
   <p>Recommended next steps: ${weak.length ? 'revisit ' + weak.map(s => SECTIONS[s.k]).join(', ') + ' using MDN Web Docs and build small practice projects.' : 'try larger projects and explore advanced JavaScript and responsive design.'}</p></div>
  <div class="card" id="review"><h3>Answer review</h3>${r.items.map(x => `<div class="rev ${x.st === 'blank' ? 'wrong' : x.st}"><b>Q${x.q.id + 1} [${x.q.s}] ${esc(x.q.q)}</b><br>Score: ${+x.got.toFixed(1)}/${x.q.m} — ${x.st}<br><small>${x.note}</small>${x.q.t === 'code' ? '' : `<br><b>Correct answer:</b> ${esc(x.ca)}`}<br><i>Explanation: ${esc(x.q.e)}</i></div>`).join('')}</div>
  <div class="row noprint"><button class="btn" data-r="print">🖨 Print / Save as PDF</button><button class="btn g" data-r="retake">Start new attempt</button></div>`;
}
function retake() { if (confirm('Clear this attempt and start over?')) { localStorage.removeItem(KEY); S = null; renderHome(); } }

initializeAssessment();
