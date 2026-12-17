(() => {
  'use strict';
  const P = window.PLAYBOOK, KEY = 'tableau-public-playbook';
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const FILES = { new: 'Current file (2023 to 2026)', old: 'Older file (2014 to 2017)' };

  // ---- Progress, kept only in this browser ----
  const blank = () => ({ steps: {}, answers: {}, mailed: {}, sent: {}, name: '', file: 'new', last: '' });
  let state = blank(), canSave = true;
  try { state = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { canSave = false; }
  if (!FILES[state.file]) state.file = 'new';
  const lost = () => canSave ? '' : ' <strong>Your browser is blocking storage, so your work will be lost when you close or reload this page.</strong>';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { canSave = false; } };

  const shop = n => P.workshops[n - 1];
  const total = id => id === 'setup' ? P.setup.count : typeof id !== 'number' ? 1 : shop(id).count;
  const ticked = id => (state.steps[id] || []).slice(0, total(id)).filter(Boolean).length;
  const done = id => ticked(id) >= total(id);
  const status = id => done(id) ? 'done' : ticked(id) ? 'part' : 'none';
  const answerOf = q => q.all || q[state.file];
  const isOpen = a => !(a.has || a.num !== undefined || a.nums);  // no single right answer
  const answersOn = n => !P.submitTo || !!state.sent[n];
  const typed = (n, i) => ((state.sent[n] ? state.sent[n].answers[i] : state.answers[`${n}.${i}`]) || '').trim();  // what was sent stays as it was sent
  const answered = n => shop(n).questions.filter((q, i) => typed(n, i)).length;
  const complete = n => answered(n) === shop(n).questions.length;

  // ---- Sidebar ----
  function link(id, title, extra = '') {
    const page = id === 'tested' || id === 'answers', s = page ? 'info' : status(id), words = { done: 'finished', part: `${ticked(id)} of ${total(id)} steps`, none: 'not started', info: '' }[s];
    const pct = page ? 0 : Math.round(ticked(id) / total(id) * 100);
    return `<a href="#/${id}" data-id="${id}" class="${s}"><span class="dot" style="--p:${pct}%" aria-hidden="true">${s === 'done' ? '✓' : typeof id === 'number' ? id : ''}</span><span>${title}${extra}</span>${words ? `<span class="sr">, ${words}</span>` : ''}</a>`;
  }
  function found(words, q) {
    const i = words.toLowerCase().indexOf(q);
    if (i < 0) return '';
    const from = Math.max(0, i - 28), cut = words.slice(from, i + q.length + 34), at = i - from;
    return `<small>${from ? '…' : ''}${esc(cut.slice(0, at))}<mark>${esc(cut.slice(at, at + q.length))}</mark>${esc(cut.slice(at + q.length))}…</small>`;
  }
  function sidebar() {
    const q = $('#find').value.trim().toLowerCase(), hit = w => !q || (w.title + ' ' + w.practise + ' ' + w.words).toLowerCase().includes(q);
    const part = (name, rows) => rows.length ? `<h2>${name}</h2><ul>${rows.map(r => `<li>${r}</li>`).join('')}</ul>` : '';
    const setup = !q || ('setup ' + P.setup.words).toLowerCase().includes(q) ? [link('setup', 'Setup', q ? found(P.setup.words, q) : '')] : [];
    let out = part('Start here', setup);
    for (const [name, a, b] of P.groups)
      out += part(name, P.workshops.filter(w => w.n >= a && w.n <= b && hit(w)).map(w => link(w.n, w.title, q ? found(w.words, q) : '')));
    if (!q) out += part('Your work', [link('answers', 'My answers')]) + part('About', [link('tested', 'What was tested')]);
    $('#list').innerHTML = out || '<p class="none">No workshop mentions that. Try a shorter word.</p>';
    const n = P.workshops.filter(w => done(w.n)).length;
    $('#tally').textContent = `${n} of ${P.workshops.length} workshops finished`;
    $('#fill').style.width = n / P.workshops.length * 100 + '%';
    const here = route();
    $$('#list a').forEach(a => { if (a.dataset.id === String(here)) a.setAttribute('aria-current', 'page'); });
  }

  // ---- Pages ----
  function home() {
    const started = ticked('setup') || P.workshops.some(w => ticked(w.n));
    const next = !started ? 'setup' : state.last && !done(state.last) ? state.last : !done('setup') ? 'setup' : (P.workshops.find(w => !done(w.n)) || {}).n;
    const label = !next ? 'Review Workshop 1' : !started ? 'Start with setup' : next === 'setup' ? 'Continue setup' : `${ticked(next) ? 'Continue' : 'Start'} Workshop ${next}: ${shop(next).title}`;
    const rows = ([name, a, b]) => `<section class="part"><h2>${name}</h2><ul class="rows">${P.workshops.filter(w => w.n >= a && w.n <= b).map(w =>
      `<li><a href="#/${w.n}"><b>${w.n}</b><span><strong>${w.title}</strong>${w.practise}</span><em class="${status(w.n)}">${done(w.n) ? 'Finished' : ticked(w.n) ? `${ticked(w.n)} of ${w.count} steps` : `${w.count} steps`}</em></a></li>`).join('')}</ul></section>`;
    return `<section class="hero"><div><h1 tabindex="-1">Learn Tableau for free, by building things</h1>
      <p>18 workshops for the free Tableau Public app. Tick off each step, copy the formulas, and compare your chart with the picture. ${P.submitTo ? 'Email your answers to see the right ones.' : 'Then check your answers.'}</p>
      <p><a class="go" href="#/${next || 1}">${label}</a> <a class="also" href="#/answers">My answers</a></p></div>
      <a class="shot" href="#/17"><img src="images/17.png" alt="A sales dashboard with a map, a combination chart and a detailed bar chart" width="1339" height="642"><span>You build this in Workshop 17</span></a></section>
      ${P.groups.map(rows).join('')}
      <section class="know"><h2>Before you start</h2><ul>
      <li><strong>Publishing is public.</strong> Anything you publish to Tableau Public can be seen by everyone. Never publish private or company data. You can do every workshop without publishing. Tableau says this edition is <a href="https://help.tableau.com/current/pro/desktop/en-us/desktop_comparison.htm" target="_blank" rel="noopener">not for commercial use</a>.</li>
      <li><strong>Save as .twbx, not .twb.</strong> A .twb made in Tableau Public can stop opening later. <a href="#/setup">Setup</a> explains why.</li>
      <li><strong>Your progress stays here.</strong> It's saved in this browser only, with no account and no tracking.${P.submitTo ? ' Your name and answers leave it only when you email them.' : ''}${lost()}</li></ul></section>
      <footer><p>Text and pictures: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. <a href="${P.repo}" target="_blank" rel="noopener">Source and data on GitHub</a>. Found a step that doesn't work? <a href="${P.repo}/issues" target="_blank" rel="noopener">Tell us</a>.</p>
      <p>Workshop 11 data: World Bank, World Development Indicators, <a href="${P.repo}/blob/main/data/README.md" target="_blank" rel="noopener">CC BY 4.0, combined and renamed</a>. The workshops are <a href="${P.repo}#licence-and-credits" target="_blank" rel="noopener">based on an earlier classroom exercise set</a>.</p>
      <p>An independent project, not made or endorsed by Tableau or Salesforce. Map backgrounds © Mapbox, © OpenStreetMap contributors.</p>
      <p><button type="button" id="reset" class="plain">Clear my progress</button></p></footer>`;
  }

  const meter = id => `<p class="meter"><span class="track"><span style="width:${ticked(id) / total(id) * 100}%"></span></span><span>${ticked(id)} of ${total(id)} steps done</span></p>`;

  function question(w, q, i) {
    const a = answerOf(q), on = answersOn(w.n), text = esc(state.answers[`${w.n}.${i}`] || '');
    const field = isOpen(a) ? `<textarea rows="3" aria-labelledby="q${i}">${text}</textarea>` : `<input type="text" aria-labelledby="q${i}" autocomplete="off" placeholder="Your answer" value="${text}">`;
    return `<li class="ask" data-q="${i}"><div class="q" id="q${i}">${q.q}</div>
      <form>${field}${on && !isOpen(a) ? '<button type="submit">Check</button>' : ''}</form>
      <p class="links">${q.hint ? '<button type="button" class="plain hint" aria-expanded="false">Show hint</button>' : ''}${on ? `<button type="button" class="plain show" aria-expanded="false">${isOpen(a) ? 'Show a sample answer' : 'Show answer'}</button>` : ''}</p>
      ${q.hint ? `<div class="tip" hidden>${q.hint}</div>` : ''}<div class="say" role="status"></div></li>`;
  }
  const offText = n => `<strong>Answers are off.</strong> ${complete(n) && state.mailed[n] === wrote(n) ? 'Already sent your email? Click the button below, then click <strong>I sent it, show the answers</strong>.' : 'Answer every question, then email them to turn on the right answers for this workshop.'}${lost()}`;
  const refreshOff = () => { const p = $('.send:not(.on) p'); if (p) p.innerHTML = offText(route()); };
  function sendBox(n) {
    if (!P.submitTo) return '';
    const all = '<a href="#/answers">See all my answers</a>';
    return state.sent[n]
      ? `<div class="send on"><p><strong>Answers are on.</strong> You sent yours on ${esc(state.sent[n].on)}. You can keep trying here; what you sent stays the same.</p><p><button type="button" class="plain" data-mail="${n}">Send it again</button> ${all}</p></div>`
      : `<div class="send"><p>${offText(n)}</p><p><button type="button" class="go" data-mail="${n}">Email my answers</button> ${all}</p></div>`;
  }
  const reply = (ok, a) => `<p class="${ok ? 'yes' : 'told'}">${ok ? '<strong>Correct.</strong> ' : ''}${esc(a.a)}</p>`;

  function workshop(n) {
    const w = shop(n), block = ([t, h]) => `<section><h2>${t}</h2>${h}</section>`, differs = w.questions.some(q => !q.all) || w.steps.includes('data-new');
    const prev = n > 1 ? `<a href="#/${n - 1}"><span>Previous</span>${shop(n - 1).title}</a>` : '<a href="#/setup"><span>Previous</span>Setup</a>';
    const next = n < P.workshops.length ? `<a class="next" href="#/${n + 1}"><span>Next</span>${shop(n + 1).title}</a>` : '<a class="next" href="#/"><span>Done</span>All workshops</a>';
    return `<header class="top"><p>Workshop ${n}</p><h1 tabindex="-1">${w.title}</h1><dl><dt>Goal</dt><dd>${w.goal}</dd><dt>Use</dt><dd>${w.use}</dd></dl>${meter(n)}</header>
      <section><h2>The situation</h2>${w.situation}</section>${w.before.map(block).join('')}
      <section class="build"><h2>Build it</h2><p class="how">Click a step's number when you've done it.</p>${w.steps}</section>
      <section class="check"><h2>Questions</h2>${differs ? `<label class="file">Your Superstore file <select id="file">${Object.entries(FILES).map(([k, v]) => `<option value="${k}"${k === state.file ? ' selected' : ''}>${v}</option>`).join('')}</select></label>` : ''}
      <ol>${w.questions.map((q, i) => question(w, q, i)).join('')}</ol>${w.note}${sendBox(n)}</section>
      ${w.after.map(block).join('')}<nav class="pager" aria-label="Previous and next">${prev}${next}</nav>`;
  }
  const setup = () => `<header class="top"><p>Start here</p><h1 tabindex="-1">${P.setup.title}</h1>${meter('setup')}</header><div class="build doc">${P.setup.html}</div><nav class="pager" aria-label="Next"><a class="next" href="#/1"><span>Next</span>${shop(1).title}</a></nav>`;
  const tested = () => `<header class="top"><p>About</p><h1 tabindex="-1">${P.tested.title}</h1></header><div class="doc">${P.tested.html}</div>`;

  function answers() {
    const some = P.workshops.filter(w => answered(w.n));
    const state_ = w => state.sent[w.n] ? `Sent ${esc(state.sent[w.n].on)}. Open it to see the right answers` : complete(w.n) ? (P.submitTo ? 'Ready to send' : 'All answered') : `${answered(w.n)} of ${w.questions.length} answered`;
    return `<header class="top"><p>Your work</p><h1 tabindex="-1">My answers</h1></header>
      <p>Your answers to every workshop, in one place. ${P.submitTo ? 'For a workshop you\u2019ve sent, this shows what you sent, not later changes. Compile it into one email, or send each workshop from its own page. A workshop\u2019s right answers turn on once you\u2019ve emailed all of its answers.' : 'Compile it into one message or file.'}${lost()}</p>
      <p class="do"><button type="button" class="go" data-mail="all"${some.length ? '' : ' disabled'}>Compile my answers</button>${some.length ? '' : ' <span>Type an answer in any workshop first.</span>'}</p>
      ${P.workshops.map(w => `<section class="mine"><h2><a href="#/${w.n}">${w.n}. ${w.title}</a> <em class="${state.sent[w.n] ? 'done' : complete(w.n) ? 'part' : ''}">${state_(w)}</em></h2>${answered(w.n) ? `<ol>${w.questions.map((q, i) => `<li>${q.q}<p class="mine-a">${esc(typed(w.n, i)) || '<em>No answer yet</em>'}</p></li>`).join('')}</ol>` : ''}</section>`).join('')}`;
  }

  function route() {
    const id = location.hash.replace(/^#\//, '').split('#')[0];
    if (id === 'setup' || id === 'tested' || id === 'answers') return id;
    const n = Number(id);
    return Number.isInteger(n) && n >= 1 && n <= P.workshops.length ? n : '';
  }
  function dress() {  // put saved ticks and the right field names on the page
    const here = route();
    $$('.tick').forEach(b => { const on = !!(state.steps[here] || [])[b.dataset.s]; b.setAttribute('aria-checked', on); b.closest('li').classList.toggle('on', on); });
    $$('[data-new]').forEach(b => { b.textContent = b.dataset[state.file]; });
  }
  function draw(move = true) {
    const here = route(), main = $('#main');
    if (typeof here === 'number' || here === 'setup') { state.last = here; save(); }
    main.className = here === '' ? 'home' : 'page';
    main.innerHTML = here === '' ? home() : here === 'setup' ? setup() : here === 'tested' ? tested() : here === 'answers' ? answers() : workshop(here);
    const name = here === '' ? '' : $('h1', main).textContent;
    document.title = name ? `${name} · Tableau Public Playbook` : 'Tableau Public Playbook';
    $('#where').textContent = typeof here === 'number' ? `${here}. ${name}` : name || 'Tableau Public Playbook';
    for (const d of $$('dialog')) if (d.open) d.close();
    dress(); sidebar(); drawer(false);
    if (typeof here === 'number' && answersOn(here)) $$('.ask').forEach(li => { const f = $('input', li); if (f && f.value.trim()) mark(li); });
    if (move) { scrollTo(0, 0); $('h1', main).focus({ preventScroll: true }); }
  }

  // ---- Checking answers ----
  const tidy = t => t.normalize('NFKC').toLowerCase().replace(/\bten\b/g, '10').replace(/\btwelve\b/g, '12').replace(/[−–]/g, '-').replace(/’/g, "'");
  const read = t => (t.match(/-?(?:\d[\d,]*)?\.?\d+(?:e-?\d+)?/g) || []).map(x => Number(x.replace(/,/g, '')));
  // The same text read several ways: 204,226 / 204 226 / 204.226 and 2,5 / 1045,582 as two numbers / 204k
  function readings(t) {
    const s = t.replace(/(\d)[ '](?=\d{3}(?!\d))/g, '$1');
    return [t, s, s.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/,/g, '.'), t.replace(/,/g, ' '), t.replace(/([\d.,]+) ?k\b/g, (_, n) => n.replace(',', '.') * 1000)].map(read);
  }
  const near = (x, want, tol) => Math.abs(x - want) <= Math.abs(want) * tol + 1e-9;
  const says = (t, w) => new RegExp('(^|[^a-z])(' + w + ')').test(t);  // only at the start of a word, so "table" isn't found in "profitable"
  const inOrder = (ns, [p, q]) => { const at = n => ns.findIndex(x => near(Math.abs(x), n, .01)); return at(p) >= 0 && at(q) > at(p); };
  function right(text, a) {
    const t = tidy(text), tol = a.tol === undefined ? .01 : a.tol, pct = t.includes('%');
    const minus = a.num < 0 && /(-|\(|minus|negative)\s*[$€£]?\s*[\d.]|\blos[es]/.test(t);
    if (a.num !== undefined) return readings(t).filter((_, i) => i !== 3).flat().some(x => near(x, a.num, tol) || (minus && near(-x, a.num, tol)) ||
      (pct ? Math.abs(a.num) < 1 && near(x / 100, a.num, tol) : Math.abs(x) < 1 && Math.abs(a.num) > 1 && near(x * 100, a.num, tol)));
    if (a.nums) return readings(t).some(ns => inOrder(ns, a.nums));
    return a.has.every(h => [].concat(h).some(w => says(t, w))) && !(a.not || []).some(w => says(t, w));
  }
  function almost(text, a, other) {
    const t = tidy(text);
    const within = other && other.has && a.has && other.has.every(h => a.has.some(x => String(x) === String(h)));  // the other file's answer is just part of this one
    if (other && !within && right(text, other)) return 'That fits the other Superstore file. Check which file is chosen above the questions.';
    if (a.num < 0 && readings(t).flat().some(x => near(-x, a.num, a.tol || .01))) return 'Right number. Check whether it should be negative.';
    if (a.nums && readings(t).some(ns => inOrder(ns, [...a.nums].reverse()))) return 'Both numbers are right. Write the one for its own year first.';
    if (a.has && a.has.length > 1 && a.has.some(h => [].concat(h).some(w => says(t, w)))) return 'Partly right. One part is missing or wrong.';
    return '';
  }

  function mark(li) {  // compare the typed answer with the right one and say so
    const n = route(), q = shop(n).questions[li.dataset.q], a = answerOf(q), text = $('input', li).value.trim(), say = $('.say', li), b = $('.show', li);
    if (!text) { say.innerHTML = '<p class="no">Type an answer first.</p>'; $('input', li).focus(); return; }
    const ok = right(text, a);
    li.classList.toggle('right', ok);
    say.innerHTML = ok ? reply(true, a) : `<p class="no"><strong>Not yet.</strong> ${almost(text, a, q.new && q[state.file === 'new' ? 'old' : 'new']) || (q.hint ? 'Check your work again, or open the hint.' : 'Look at your chart again.')}</p>`;
    b.setAttribute('aria-expanded', ok); b.textContent = ok ? 'Hide answer' : 'Show answer';
  }

  // ---- Emailing answers. There is no server: the learner's own email app sends the message. ----
  const today = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  function words(html) {
    const d = document.createElement('div'); d.innerHTML = html;
    $$('[data-new]', d).forEach(b => { b.textContent = b.dataset[state.file]; });
    return d.textContent.trim().replace(/\s+/g, ' ');
  }
  const mail = { ns: [], all: false };
  const letter = () => ['Tableau Public Playbook', `Name: ${state.name.trim()}`, `Date: ${today()}`, `Superstore file: ${FILES[state.file]}`,
    ...mail.ns.flatMap(n => ['', `WORKSHOP ${n}: ${shop(n).title}`, `Steps ticked: ${ticked(n)} of ${total(n)}${state.sent[n] ? `. First sent: ${state.sent[n].on}` : ''}`,
      ...shop(n).questions.flatMap((q, i) => [`${i + 1}. ${words(q.q)}`, `   Answer: ${typed(n, i).replace(/\s*\n\s*/g, ' / ') || '(no answer)'}`])])].join('\n');
  const subject = () => `Tableau Playbook, ${mail.all ? 'all answers' : `Workshop ${mail.ns[0]}`}, ${state.name.trim()}`;
  function openMail(what) {
    mail.all = what === 'all'; mail.ns = mail.all ? P.workshops.map(w => w.n).filter(answered) : [Number(what)];
    if (!mail.all && !complete(mail.ns[0])) {
      const li = $$('.ask').find(x => !$('input,textarea', x).value.trim());
      $('.say', li).innerHTML = '<p class="no">Answer this one first.</p>'; $('input,textarea', li).focus(); return;
    }
    const part = mail.ns.filter(n => !complete(n)), many = part.length > 1;
    $('#mail-title').textContent = mail.all ? 'Compile my answers' : `Email my answers: Workshop ${mail.ns[0]}`;
    $('#mail-note').textContent = part.length && P.submitTo ? `Workshop${many ? 's' : ''} ${list(part)} still ${many ? 'have' : 'has'} an empty answer, so ${many ? 'their' : 'its'} right answers will stay off for now.` : '';
    $('#to').textContent = P.submitTo; $('#to').parentNode.hidden = !P.submitTo;
    $$('[data-by=app],[data-by=gmail]').forEach(b => { b.hidden = !P.submitTo; });
    $('#who').value = state.name; $('#who-error').textContent = ''; 
    const again = P.submitTo && unsent().length && unsent().every(n => state.mailed[n] === wrote(n));  // the message was opened before, then this window or page was closed
    $('#mail-next').textContent = again ? 'Already sent it? Turn the answers on below. If not, send it now.' : ''; $('#sent').hidden = !again;
    $('#letter').textContent = letter(); $('#mail').showModal(); (state.name ? $('#mail .routes button:not([hidden])') : $('#who')).focus();
    if (again) $('#sent').scrollIntoView({ block: 'nearest' });
  }
  const list = a => a.length < 2 ? String(a[0]) : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
  function visit(url, tab) { const a = document.createElement('a'); a.href = url; if (tab) { a.target = '_blank'; a.rel = 'noopener'; } a.click(); }
  async function sendBy(how) {
    if (!state.name.trim()) { $('#who-error').textContent = 'Type your name first, so your answers can be matched to you.'; $('#who').focus(); return; }
    unsent().forEach(n => { state.mailed[n] = wrote(n); }); save();
    const text = letter(), enc = encodeURIComponent, limit = how === 'gmail' ? 6000 : 1800;  // longer links get cut off by email apps
    if (how === 'file') {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text.replace(/\n/g, '\r\n')], { type: 'text/plain' }));
      a.download = `${subject().replace(/[^\p{L}\p{N}]+/gu, '-')}.txt`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      $('#mail-next').textContent = P.submitTo ? 'Saved to your downloads. Attach the file to an email, send it, then come back here.' : 'Saved to your downloads.';
    } else {
      const copying = copy(text), long = enc(text.replace(/\n/g, '\r\n')).length > limit;
      const body = enc((long ? `Name: ${state.name.trim()}\n\n[Paste your answers here. Computer: Ctrl+V, or Command+V on a Mac. Phone: press and hold, then tap Paste.]` : text).replace(/\n/g, '\r\n'));
      if (how === 'app') visit(`mailto:${P.submitTo}?subject=${enc(subject())}&body=${body}`);
      if (how === 'gmail') visit(`https://mail.google.com/mail/?view=cm&fs=1&to=${enc(P.submitTo)}&su=${enc(subject())}&body=${body}`, true);
      const copied = await copying;
      $('#mail-next').textContent = how === 'copy' ? (copied ? `Copied. ${P.submitTo ? `Paste it into an email to ${P.submitTo}, send it, then come back here.` : ''}` : 'Your browser blocked copying. Select the text above and copy it, or save it as a file.')
        : long ? `${copied ? 'Your answers are too long to fill in for you, so they have been copied.' : 'Your answers are too long to fill in for you. Select the text above and copy it.'} Paste them into the email, press Send, then come back here.` : 'Press Send in your email, then come back here. If no email opened, use Gmail or copy the message.';
    }
    $('#sent').hidden = !P.submitTo || !unsent().length;
    ($('#sent').hidden ? $('#mail-next') : $('#sent')).scrollIntoView({ block: 'nearest' });
  }
  const unsent = () => mail.ns.filter(n => complete(n) && !state.sent[n]);
  const wrote = n => JSON.stringify(shop(n).questions.map((q, i) => typed(n, i)));
  function confirmSent() {
    const fresh = unsent();
    fresh.forEach(n => { state.sent[n] = { on: today(), answers: shop(n).questions.map((q, i) => typed(n, i)) }; });
    save(); $('#mail').close(); draw(false);
    if (fresh.length) toast(`Answers are on for Workshop${fresh.length > 1 ? 's' : ''} ${list(fresh)}.`);
    const say = $('.send.on') || $('#main h1'); say.tabIndex = -1; say.focus({ preventScroll: true });
  }

  // ---- Events ----
  let toastTimer;
  function toast(text, undo) {
    const t = $('#toast'); t.textContent = text; t.classList.add('up');
    if (undo) { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Undo'; b.onclick = () => { undo(); t.classList.remove('up'); }; t.append(b); b.focus({ preventScroll: true }); }
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('up'), undo ? 9000 : 2500);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* file:// and old browsers */ }
    const a = document.createElement('textarea'); a.value = text; a.style.position = 'fixed'; a.style.opacity = 0; ($('dialog[open]') || document.body).append(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { /* not allowed */ } a.remove(); return ok;
  }
  function drawer(open) {
    document.body.classList.toggle('open', open); $('#main').inert = open; $('#shade').hidden = !open; $('#menu').setAttribute('aria-expanded', open);
    $('#side').inert = !open && matchMedia('(max-width:900px)').matches;
  }

  $('#main').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const here = route();
    if (b.dataset.mail) openMail(b.dataset.mail);
    else if (b.classList.contains('tick')) {
      const was = done(here), list = state.steps[here] = state.steps[here] || [];
      list[b.dataset.s] = list[b.dataset.s] ? 0 : 1; for (let i = 0; i < list.length; i++) list[i] = list[i] ? 1 : 0;
      save(); dress(); sidebar();
      $('.meter .track span').style.width = ticked(here) / total(here) * 100 + '%'; $('.meter > span:last-child').textContent = `${ticked(here)} of ${total(here)} steps done`;
      if (!was && done(here)) toast(here === 'setup' ? 'Setup finished. On to Workshop 1.' : 'All steps done. Try the questions next.');
    } else if (b.classList.contains('copy')) {
      const ok = await copy($('code', b.parentNode).textContent.trimEnd());
      b.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(() => { b.textContent = 'Copy'; }, 1800);
    } else if (b.classList.contains('zoom')) {
      const from = $('img', b), to = $('#big img'); to.src = from.getAttribute('src'); to.alt = from.alt; $('#big').showModal();
    } else if (b.classList.contains('hint')) {
      const t = $('.tip', b.closest('li')); t.hidden = !t.hidden; b.textContent = t.hidden ? 'Show hint' : 'Hide hint'; b.setAttribute('aria-expanded', !t.hidden);
    } else if (b.classList.contains('show')) {
      const li = b.closest('li'), a = answerOf(shop(here).questions[li.dataset.q]), say = $('.say', li), open = b.getAttribute('aria-expanded') !== 'true';
      const idle = isOpen(a) ? 'Show a sample answer' : 'Show answer';
      say.innerHTML = open ? reply(false, a) : ''; b.setAttribute('aria-expanded', open); b.textContent = open ? 'Hide answer' : idle; if (!open) li.classList.remove('right');
    } else if (b.id === 'reset') {
      if (!confirm(`Clear all your ticks and answers?${P.submitTo ? ' The right answers will be off again until you email each workshop.' : ''}`)) return;
      const old = JSON.stringify(state); state = { ...blank(), file: state.file }; save(); draw(false); toast('Progress cleared.', () => { state = JSON.parse(old); save(); draw(false); });
    }
  });
  $('#main').addEventListener('submit', e => {
    e.preventDefault();
    const li = e.target.closest('li');
    if (answersOn(route())) return mark(li);
    const next = li.nextElementSibling; (next ? $('input,textarea', next) : $('[data-mail]')).focus();  // Enter moves on while answers are off
  });
  $('#main').addEventListener('input', e => {
    const li = e.target.closest('.ask'); if (!li) return;
    state.answers[`${route()}.${li.dataset.q}`] = e.target.value; save();
    if (!answersOn(route())) { $('.say', li).innerHTML = ''; refreshOff(); }
  });
  $('#mail').addEventListener('close', refreshOff);
  $('#who').addEventListener('input', e => { state.name = e.target.value; save(); $('#who-error').textContent = ''; $('#letter').textContent = letter(); });
  $('#mail').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.by) sendBy(b.dataset.by); else if (b.id === 'sent') confirmSent(); });
  $('#main').addEventListener('change', e => { if (e.target.id === 'file') { state.file = e.target.value; save(); const y = scrollY; draw(false); scrollTo(0, y); $('#file').focus({ preventScroll: true }); toast(`Answers now match the ${state.file === 'new' ? 'current' : 'older'} file.`); } });
  $('#find').addEventListener('input', sidebar);
  $('#menu').addEventListener('click', () => { const open = !document.body.classList.contains('open'); drawer(open); if (open) $('#side .brand').focus(); });
  $('#shade').addEventListener('click', () => { drawer(false); $('#menu').focus(); });
  $('#list').addEventListener('click', e => { if (e.target.closest('a[aria-current]')) drawer(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('open')) { drawer(false); $('#menu').focus(); } });
  $('#big').addEventListener('click', e => { if (e.target.id === 'big') e.target.close(); });
  matchMedia('(max-width:900px)').addEventListener('change', () => drawer(false));
  const shown = () => JSON.stringify([state.sent, state.answers, state.file, state.steps]);
  addEventListener('storage', e => { if (e.key === KEY && e.newValue) { try {
    const was = shown(), y = scrollY; state = { ...blank(), ...JSON.parse(e.newValue) };
    if (was === shown() || $('dialog[open]')) { dress(); sidebar(); } else { draw(false); scrollTo(0, y); }  // the same playbook is open in another tab
  } catch { /* ignore */ } } });
  $('.skip').addEventListener('click', e => { e.preventDefault(); $('#main').focus(); });
  document.addEventListener('click', e => { if (e.target.closest('a[href^="#/"]')) history.replaceState({ y: scrollY }, ''); });  // so Back returns to the same spot
  addEventListener('hashchange', () => { draw(); if (history.state && history.state.y) scrollTo(0, history.state.y); });
  draw(false);
})();
