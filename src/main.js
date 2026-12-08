import event from './content/event.json';
import stats from './content/stats.json';
import teams from './content/teams.json';
import honours from './content/honours.json';
import gallery from './content/gallery.json';
import season1 from './content/season1.json';
import coaching from './content/coaching.json';
import sponsors from './content/sponsors.json';
import contact from './content/contact.json';
import players from './content/players.json';
import { renderLegal } from './legal.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/* ---------------- icons ---------------- */
const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8h0a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 7 2.9a9.8 9.8 0 0 1 2.9 7c0 5.4-4.4 9.7-9.9 9.7zm8.4-18.1A11.8 11.8 0 0 0 12 .2C5.5.2.2 5.5.2 12c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.6a11.8 11.8 0 0 0 5.6 1.4h0c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
  trophy: '<svg class="trophy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg>',
};

/* ---------------- data bindings ---------------- */
const tz = 'Asia/Kolkata';
const start = new Date(event.start);
const end = new Date(event.end || event.start);
const fmt = (d, o) => new Intl.DateTimeFormat('en-GB', { timeZone: tz, ...o }).format(d);
const sameMonth = fmt(start, { month: 'long', year: 'numeric' }) === fmt(end, { month: 'long', year: 'numeric' });
const oneDay = fmt(start, { dateStyle: 'medium' }) === fmt(end, { dateStyle: 'medium' });
const month = (d) => fmt(d, { month: 'long' });
const day = (d) => fmt(d, { day: 'numeric' });
const year = (d) => fmt(d, { year: 'numeric' });
const wd = (d) => fmt(d, { weekday: 'short' });
const dates = oneDay
  ? `${month(start)} ${day(start)}, ${year(start)}`
  : sameMonth
    ? `${month(start)} ${day(start)}–${day(end)}, ${year(start)}`
    : `${month(start)} ${day(start)} – ${month(end)} ${day(end)}, ${year(end)}`;
const datesLong = oneDay
  ? `${wd(start)} ${day(start)} ${month(start)} ${year(start)}`
  : `${wd(start)} ${day(start)} – ${wd(end)} ${day(end)} ${month(end)} ${year(end)}`;
const regOpen = event.registrationOpen && /^https?:\/\//.test(event.registrationUrl || '');

const bind = {
  dates, datesLong,
  venue: event.venue, venueMap: event.venueMap,
  ruleBook: event.ruleBook, ruleBookLabel: event.ruleBookLabel || 'Rule Book',
  instagram: contact.instagram, instagramHandle: contact.instagramHandle,
  whatsappGroup: contact.whatsappGroup,
  honoursSubtitle: honours.subtitle,
  playersTitle: players.title,
};
$$('[data-bind]').forEach((el) => { const v = bind[el.dataset.bind]; if (v) el.textContent = v; });
$$('[data-bind-href]').forEach((el) => { const v = bind[el.dataset.bindHref]; if (v) el.href = v; });
$('#year').textContent = new Date().getFullYear();

const regBtn = $('#registerBtn');
if (regOpen) {
  regBtn.href = event.registrationUrl;
  regBtn.textContent = `Register for ${event.edition}`;
  $('#joinLead').textContent = `Registrations for ${event.name} ${event.edition} are open. Secure your place, then join the ITE WhatsApp community for draws and match-day updates.`;
  const wa = document.createElement('a');
  wa.className = 'btn btn--ghost btn--lg'; wa.href = contact.whatsappGroup; wa.target = '_blank'; wa.rel = 'noopener';
  wa.textContent = 'Join the WhatsApp community';
  regBtn.after(wa);
  [$('.nav__cta'), $('.hero__ctas .btn--gold'), $('#poolCta')].forEach((a) => {
    a.href = event.registrationUrl; a.target = '_blank'; a.rel = 'noopener';
  });
  $('.nav__cta').textContent = 'Register';
  $('.hero__ctas .btn--gold').textContent = 'Register now';
}

/* ---------------- safety: add newer page parts if an older index.html is deployed ---------------- */
if (!document.getElementById('roster')) {
  const r = document.createElement('section'); r.className = 'roster'; r.id = 'roster'; r.hidden = true;
  (document.getElementById('legal') || document.body).after(r);
}
if (!document.getElementById('poolAll') && document.getElementById('poolCta')) {
  const btn = document.createElement('a'); btn.className = 'btn btn--ghost'; btn.id = 'poolAll'; btn.href = '#/players'; btn.hidden = true;
  btn.textContent = 'View all players →';
  const cta = document.getElementById('poolCta');
  const wrap = document.createElement('div'); wrap.className = 'pool__ctas';
  cta.parentNode.insertBefore(wrap, cta); wrap.append(cta, btn);
}

/* ---------------- player pool (from a published Google Sheet) ---------------- */
const cap = Number(players.capacity) || 0;
$('#poolCap').textContent = cap;
function parseCsv(t) {
  const rows = []; let row = []; let cell = ''; let q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '"' && t[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
let poolNames = [];
const PREVIEW = 12;
const initials = (x) => x.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
function showPool(names) {
  poolNames = names;
  const n = names.length;
  const full = cap && n >= cap;
  $('#poolN').textContent = n;
  requestAnimationFrame(() => { $('#poolBar').style.width = cap ? `${Math.min(100, (n / cap) * 100)}%` : '0'; });
  $('#poolSub').textContent = full
    ? 'The pool is full. Join the WhatsApp community to hear about the waitlist and the next season.'
    : n && cap - n <= 10 ? `Only ${cap - n} spot${cap - n === 1 ? '' : 's'} left. Register now to make the draft.`
    : n ? `${cap - n} spots left. Every confirmed player is drafted into one of the eight teams.`
      : 'Registrations are open. Be one of the first names in the draft pool.';
  $('#poolList').innerHTML = ''; // names live on the players page only
  $('#poolAll').hidden = !players.showNames || n === 0;
  if (!$('#roster').hidden) renderRoster();
  if (full) { const c = $('#poolCta'); c.textContent = 'Join the WhatsApp community'; c.href = contact.whatsappGroup; }
  if (!regOpen && !full) { $('#poolCta').href = '#join'; $('#poolCta').removeAttribute('target'); }
}
showPool([]);
if (/^https:\/\//.test(players.sheetCsvUrl || '')) {
  fetch(players.sheetCsvUrl, { cache: 'no-store' }).then((r) => r.ok ? r.text() : '').then((t) => {
    const names = parseCsv(t).map((r) => (r[0] || '').trim()).filter((x) => x && !/^(name|player|players|full name)$/i.test(x));
    showPool([...new Set(names)]);
  }).catch(() => {});
}

/* ---------------- stats ---------------- */
$('#stats').innerHTML = stats.items.map((s, i) => `
  <div class="stat reveal" style="--d:${i * 0.1}s">
    <span class="stat__n" data-count="${Number(s.value) || 0}" data-suffix="${esc(s.suffix)}">${esc(s.value)}${esc(s.suffix)}</span>
    <span class="stat__l">${esc(s.label)}</span>
    <span class="stat__s">${esc(s.note)}</span>
  </div>`).join('');

/* ---------------- teams ---------------- */
$('#teamsGrid').innerHTML = teams.items.map((t, i) => {
  const ivory = t.ivory ? ' team--ivory' : '';
  const cap = t.captain
    ? `<div class="team__cap"><small>Team Captain</small><strong>${esc(t.captain)}</strong></div>`
    : `<div class="team__cap"><small>Team Captain</small><span class="team__soon"><i></i>Reveal soon</span></div>`;
  const photo = t.captain && t.photo
    ? `<img class="team__photo" src="${esc(t.photo)}" alt="${esc(t.captain)}, captain of Team ${esc(t.name)}" loading="lazy" />`
    : `<div class="team__q" aria-hidden="true">?</div>`;
  return `<article class="team reveal${ivory}" style="--c:${esc(t.main)};--l:${esc(t.light)};--d:${(i % 4) * 0.08}s">
      <span class="team__mono" aria-hidden="true">${esc(t.name[0])}</span>
      <div class="team__top"><span class="team__kicker">Team</span><h3 class="team__name">${esc(t.name)}</h3><div class="team__legend">After ${esc(t.legend)}</div></div>
      ${photo}${cap}
    </article>`;
}).join('');

if (finePointer && !reduced) {
  $$('.team').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
      card.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
      card.style.setProperty('--gx', `${x * 100}%`); card.style.setProperty('--gy', `${y * 100}%`);
    });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  });
}

/* ---------------- honours ---------------- */
$('#honoursGrid').innerHTML = honours.items.map((h, i) => {
  const pair = /&| and /i.test(h.winner);
  return `<article class="hon reveal" style="--d:${(i % 2) * 0.1}s">
    <div class="hon__img">
      <img src="${esc(h.winnerPhoto)}" alt="${esc(h.winner)}, ${esc(h.category)} ${pair ? 'champions' : 'champion'}" loading="lazy" />
      <span class="hon__cat">${esc(h.category)}</span>
      <div class="hon__win">
        <div><small>${I.trophy}${pair ? 'Champions' : 'Champion'}</small><strong>${esc(h.winner)}</strong></div>
        ${h.score ? `<span class="hon__score">${esc(h.score)}</span>` : ''}
      </div>
    </div>
    <div class="hon__ru">
      ${h.runnerUpPhoto ? `<img src="${esc(h.runnerUpPhoto)}" alt="${esc(h.runnerUp)}" loading="lazy" />` : ''}
      <div><small>Runner${/&| and /i.test(h.runnerUp) ? 's' : ''}-up</small><strong>${esc(h.runnerUp)}</strong></div>
    </div>
  </article>`;
}).join('');

/* ---------------- gallery + lightbox ---------------- */
const rail = $('#galleryRail');
rail.innerHTML = gallery.items.map((g, i) => `
  <button class="shot" data-i="${i}" aria-label="Open photo: ${esc(g.alt)}">
    <img src="${esc(g.thumb || g.image)}" srcset="${esc(g.thumb || g.image)} 800w, ${esc(g.image)} 1600w" sizes="(max-width: 700px) 90vw, 50vw" alt="${esc(g.alt)}" loading="lazy" draggable="false" />
  </button>`).join('');
const step = () => rail.clientWidth * 0.7;
$('#galPrev').onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' });
$('#galNext').onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });
let drag = null; let moved = false;
rail.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, s: rail.scrollLeft }; moved = false; });
window.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 5) { moved = true; rail.classList.add('is-drag'); } rail.scrollLeft = drag.s - dx; });
window.addEventListener('pointerup', () => { drag = null; rail.classList.remove('is-drag'); });
const lb = $('#lightbox'); const lbImg = $('img', lb); let lbI = 0; let lbList = gallery.items;
const showLb = (i) => { lbI = (i + lbList.length) % lbList.length; const g = lbList[lbI]; lbImg.src = g.image; lbImg.alt = g.alt; };
const openLb = (list, i) => { lbList = list; showLb(i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lightbox__close').focus(); };
rail.addEventListener('click', (e) => { const b = e.target.closest('.shot'); if (!b || moved) return; openLb(gallery.items, +b.dataset.i); });

/* ---------------- coaching ---------------- */
if ($('#coaching')) {
  const c = coaching;
  if (c.eyebrow) $('#coachEyebrow').textContent = c.eyebrow;
  if (c.title) {
    const w = c.title.trim().split(/\s+/); const tail = w.length > 3 ? w.splice(-3).join(' ') : w.splice(-1).join(' ');
    $('#coachTitle').innerHTML = `${esc(w.join(' '))} <em>${esc(tail).replace(/ (?=\S+$)/, '&nbsp;').replace(/ V /, '&nbsp;V ')}</em>`;
  }
  $('#coachIntro').textContent = c.intro || '';
  if (c.portrait) { $('#coachPortrait').src = c.portrait; $('#coachPortrait').alt = c.portraitAlt || 'Visakh V S'; }
  if (c.badge) $('#coachBadge').textContent = c.badge; else $('#coachBadge').remove();
  $('#coachStats').innerHTML = (c.stats || []).map((s) => `<div class="cstat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('');
  $('#coachCreds').innerHTML = (c.credentials || []).map((t) => `<li>${esc(t)}</li>`).join('');
  $('#coachPrograms').innerHTML = (c.programs || []).map((p, i) => `<article class="cprog reveal" style="--d:${i * 0.08}s"><span class="cprog__n">0${i + 1}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></article>`).join('');
  const cph = c.photos || [];
  $('#coachPhotos').innerHTML = cph.map((g, i) => `<button class="cshot reveal" style="--d:${i * 0.06}s" data-i="${i}" aria-label="Open photo: ${esc(g.alt)}"><img src="${esc(g.image)}" alt="${esc(g.alt)}" loading="lazy" /></button>`).join('');
  $('#coachPhotos').addEventListener('click', (e) => { const b = e.target.closest('.cshot'); if (!b) return; openLb(cph, +b.dataset.i); });
  const num = String(c.whatsapp || '').replace(/\D/g, '');
  if (num) $('#coachWa').href = `https://wa.me/${num}?text=${encodeURIComponent(c.whatsappMessage || '')}`; else $('#coachWa').remove();
  if (c.phone) { $('#coachCall').href = `tel:${c.phone.replace(/\s/g, '')}`; $('#coachCall').textContent = `Call ${c.phone}`; } else $('#coachCall').remove();
  $('#coachNote').textContent = c.note || '';
  const ic = (d) => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const links = [];
  if (num) links.push(`<a class="clink" href="https://wa.me/${num}?text=${encodeURIComponent(c.whatsappMessage || '')}" target="_blank" rel="noopener">${ic('<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 9.5c.3 1.6 1.9 3.6 4 4.5l1.3-1.2 2 1c-.3 1.2-1.4 1.8-2.6 1.6C10.7 15 8.6 12.7 8 10.3 7.8 9 8.4 8 9.5 7.7l1 2z"/>')}<span>WhatsApp</span></a>`);
  const ig = String(c.instagram || '').replace(/^@/, '').trim();
  if (ig) links.push(`<a class="clink" href="https://www.instagram.com/${encodeURIComponent(ig)}/" target="_blank" rel="noopener">${ic('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>')}<span>@${esc(ig)}</span></a>`);
  if (c.email) links.push(`<a class="clink" href="mailto:${esc(c.email)}?subject=${encodeURIComponent('Tennis coaching enquiry')}">${ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>')}<span>${esc(c.email)}</span></a>`);
  $('#coachLinks').innerHTML = links.join('');
}

/* ---------------- season 1 throwback ---------------- */
const s1Grid = $('#s1Grid');
if (s1Grid && season1.items && season1.items.length) {
  if (season1.eyebrow) $('#s1Eyebrow').textContent = season1.eyebrow;
  if (season1.title) {
    const w = season1.title.trim().split(/\s+/);
    const tail = w.length > 2 ? w.splice(-2).join(' ') : w.splice(-1).join(' ');
    $('#s1Title').innerHTML = `${esc(w.join(' '))} <em>${esc(tail)}</em>`;
  }
  $('#s1Intro').textContent = season1.intro || '';
  s1Grid.innerHTML = season1.items.map((g, i) => `
    <button class="pol pol--${esc(g.size || 'small')} reveal" style="--d:${(i % 4) * 0.07}s" data-i="${i}" aria-label="Open photo: ${esc(g.alt)}">
      <span class="pol__img"><img src="${esc(g.thumb || g.image)}" srcset="${esc(g.thumb || g.image)} 760w, ${esc(g.image)} 1600w" sizes="(max-width: 700px) 100vw, 50vw" alt="${esc(g.alt)}" loading="lazy" style="object-position:${esc(g.focus || '50% 50%')}" /></span>
      ${g.caption ? `<span class="pol__cap">${esc(g.caption)}</span>` : ''}
    </button>`).join('');
  s1Grid.addEventListener('click', (e) => { const b = e.target.closest('.pol'); if (!b) return; openLb(season1.items, +b.dataset.i); });
} else if (s1Grid) { $('#season1').hidden = true; }
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; };
$('.lightbox__close').onclick = closeLb;
$('.lightbox__prev').onclick = () => showLb(lbI - 1);
$('.lightbox__next').onclick = () => showLb(lbI + 1);
lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
window.addEventListener('keydown', (e) => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') showLb(lbI + 1); if (e.key === 'ArrowLeft') showLb(lbI - 1);
});

/* ---------------- partners ---------------- */
$('#partnersGrid').innerHTML = sponsors.items.map((s, i) => {
  const tag = s.url ? 'a' : 'div';
  const href = s.url ? ` href="${esc(s.url)}" target="_blank" rel="noopener"` : '';
  const img = s.image ? (s.image.startsWith('/') || s.image.startsWith('http') ? s.image : `/${s.image}`) : '';
  return `<${tag} class="sp reveal" style="--d:${i * 0.08}s"${href}>
    <div class="sp__logo">${img ? `<img src="${esc(img)}" alt="${esc(s.name)}" loading="lazy" />` : `<strong>${esc(s.name)}</strong>`}</div>
    <span class="sp__role">${esc(s.role)}</span></${tag}>`;
}).join('');
$('#partnerMail').href = `mailto:${contact.email}?subject=${encodeURIComponent('Partnering with ITE')}`;

/* ---------------- contact ---------------- */
const tel = (p) => `+91${String(p).replace(/\D/g, '').slice(-10)}`;
const cards = [
  ...contact.people.map((p, i) => ({ href: `tel:${tel(p.phone)}`, ic: I.phone, k: p.role || 'Call', v: p.name, n: p.phone, wide: i === 0 && contact.people.length % 2 === 1 })),
  { href: contact.whatsappGroup, ic: I.wa, k: 'WhatsApp community', v: 'Join the ITE group', ext: true, wide: true },
  { href: `mailto:${contact.email}`, ic: I.mail, k: 'Email', v: contact.email, wide: true },
  { href: contact.instagram, ic: I.ig, k: 'Instagram', v: contact.instagramHandle, ext: true },
  { href: contact.youtube, ic: I.yt, k: 'YouTube', v: contact.youtubeHandle, ext: true },
].filter((c) => c.href && !/undefined/.test(c.href));
$('#contactList').innerHTML = cards.map((c, i) => `
  <a class="cc reveal${c.wide ? ' cc--wide' : ''}" style="--d:${i * 0.06}s" href="${esc(c.href)}"${c.ext ? ' target="_blank" rel="noopener"' : ''}>
    <span class="cc__ic">${c.ic}</span><span class="cc__t"><small>${esc(c.k)}</small><span>${esc(c.v)}</span>${c.n ? `<span class="cc__n">${esc(c.n)}</span>` : ''}</span>
  </a>`).join('');
$('#footerSocial').innerHTML = [
  [contact.instagram, I.ig, 'Instagram'], [contact.youtube, I.yt, 'YouTube'],
  [contact.whatsappGroup, I.wa, 'WhatsApp community'], [`mailto:${contact.email}`, I.mail, 'Email'],
].filter((x) => x[0]).map(([h, ic, l]) => `<a href="${esc(h)}" aria-label="${l}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${ic}</a>`).join('');

/* ---------------- countdown ---------------- */
const cd = $('#countdown');
const pad = (n) => String(n).padStart(2, '0');
function tick() {
  const now = Date.now(); let diff = start - now;
  if (diff <= 0) {
    const live = now < end.getTime() + 864e5;
    cd.innerHTML = live ? '<div style="min-width:auto;padding:14px 22px"><b style="font-size:20px">Live now</b><span>Season in play</span></div>' : '';
    if (!live) cd.style.display = 'none';
    return false;
  }
  const d = Math.floor(diff / 864e5); diff -= d * 864e5;
  const h = Math.floor(diff / 36e5); diff -= h * 36e5;
  const m = Math.floor(diff / 6e4); const s = Math.floor((diff - m * 6e4) / 1000);
  $('[data-cd="d"]', cd).textContent = pad(d); $('[data-cd="h"]', cd).textContent = pad(h);
  $('[data-cd="m"]', cd).textContent = pad(m); $('[data-cd="s"]', cd).textContent = pad(s);
  return true;
}
if (tick()) setInterval(tick, 1000);

/* ---------------- reveal + count-up ---------------- */
const countUp = (el) => {
  const to = +el.dataset.count; const from = to > 1000 ? to - 17 : 0; const suf = el.dataset.suffix || '';
  if (reduced) { el.textContent = to + suf; return; }
  const t0 = performance.now(); const dur = 1900;
  const f = (t) => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(from + (to - from) * e) + suf; if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
};
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  en.target.classList.add('is-in');
  $$('[data-count]', en.target).forEach(countUp);
  io.unobserve(en.target);
}), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
$$('.reveal').forEach((el) => io.observe(el));

/* ---------------- nav ---------------- */
const nav = $('#nav'); const toggle = $('#navToggle'); const links = $('#navLinks');
let menuY = 0;
const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  links.classList.toggle('is-open', open);
  nav.classList.toggle('menu-open', open);
  menuY = scrollY;
};
toggle.onclick = () => setMenu(!isOpen());
links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => { if (isOpen() && !nav.contains(e.target)) setMenu(false); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) setMenu(false); });
window.addEventListener('scroll', () => { if (isOpen() && Math.abs(scrollY - menuY) > 60) setMenu(false); }, { passive: true });
const secIo = new IntersectionObserver((ens) => ens.forEach((en) => {
  if (!en.isIntersecting) return;
  $$('a', links).forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${en.target.id}`));
}), { rootMargin: '-45% 0px -50% 0px' });
['season', 'teams', 'players', 'honours', 'gallery', 'partners', 'contact'].forEach((id) => secIo.observe(document.getElementById(id)));

/* ---------------- hero parallax ---------------- */
const hero = $('.hero'); const player = $('#heroPlayer'); const heroImg = $('#heroImg');
let mx = 0; let my = 0;
if (finePointer && !reduced) hero.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
const onImg = () => document.body.classList.add('is-loaded');
heroImg.complete ? onImg() : heroImg.addEventListener('load', onImg);
setTimeout(onImg, 1500);

/* ---------------- the ball's journey ---------------- */
const ball = $('#ball'); const shadow = $('#ballShadow'); const layer = $('#ballLayer');
const RACKET = { x: 0.7466, y: 0.296 }; // racket face on the hero cut-out
let stops = []; let racketBase = { x: 0, y: 0 }; let lastW = 0;
const joinTarget = $('.join__target'); let landed = false;
const docTop = (el) => el.getBoundingClientRect().top + scrollY;
function layout() {
  const vw = document.documentElement.clientWidth;
  const r = heroImg.getBoundingClientRect();
  const px = parseFloat(player.style.getPropertyValue('--px')) || 0; const py = parseFloat(player.style.getPropertyValue('--py')) || 0;
  racketBase = { x: r.left - px + r.width * RACKET.x, y: r.top - py + scrollY + r.height * RACKET.y };
  const first = { x: racketBase.x + px, y: racketBase.y + py, el: null };
  const list = $$('.ball-stop').map((el) => {
    let x; let y;
    if (el.id === 'ballEnd') {
      const t = joinTarget.getBoundingClientRect();
      x = t.left + t.width / 2; y = t.top + scrollY + t.height / 2;
    } else {
      const p = el.parentElement.getBoundingClientRect();
      const f = parseFloat(el.dataset.ball || 0.5);
      x = vw * (vw < 700 ? (f < 0.5 ? 0.05 : 0.95) : f);
      y = p.top + scrollY + p.height * parseFloat(el.dataset.ballY || 0.5);
    }
    return { x: Math.min(vw - 24, Math.max(24, x)), y, el };
  }).filter((s) => s.y > first.y + 40).sort((a, b) => a.y - b.y);
  stops = [first, ...list];
  layer.style.height = `${document.documentElement.scrollHeight}px`;
  lastW = vw;
}
let layoutQueued = false;
const queueLayout = () => { if (layoutQueued) return; layoutQueued = true; requestAnimationFrame(() => { layoutQueued = false; layout(); }); };
let parX = 0; let parY = 0;

const pos = { x: -100, y: 0 }; const tgt = { x: 0, y: 0 };
let rot = 0; let seg = 0; let mode = 'idle'; let introT0 = 0; let lastT = performance.now(); let lift = 0;
const TRAILS = 7; const trail = [];
for (let i = 0; i < TRAILS; i++) { const d = document.createElement('div'); d.className = 'ball-trail'; d.style.opacity = 0; layer.insertBefore(d, ball); trail.push({ el: d, x: 0, y: 0 }); }
const HN = 24; const hist = Array.from({ length: HN }, () => ({ x: 0, y: 0 })); let hi = 0; let filled = 0;
let still = 0;
function impact(x, y) {
  const d = document.createElement('div'); d.className = 'impact';
  d.style.transform = 'none'; d.style.left = `${x}px`; d.style.top = `${y}px`;
  layer.appendChild(d); setTimeout(() => d.remove(), 900);
}

function target() {
  const a = stops[0]; const last = stops[stops.length - 1];
  const ty = Math.min(last.y, a.y + scrollY);
  let i = 0; while (i < stops.length - 2 && ty >= stops[i + 1].y) i++;
  const s0 = stops[i]; const s1 = stops[i + 1] || s0;
  const span = Math.max(1, s1.y - s0.y);
  const t = Math.min(1, Math.max(0, (ty - s0.y) / span));
  const e = 0.5 - Math.cos(Math.PI * t) / 2;
  return { x: s0.x + (s1.x - s0.x) * e, y: ty, seg: ty >= last.y ? stops.length - 1 : i, hop: Math.sin(Math.PI * t), end: ty >= last.y };
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (!stops.length) layout();
  stops[0].x = racketBase.x + parX; stops[0].y = racketBase.y + parY;
  let hop = 0; let sx = 1;
  if (mode === 'intro') {
    const p = Math.min(1, (now - introT0) / 1100);
    const e = 1 - Math.pow(1 - p, 3);
    const a = stops[0];
    const from = { x: -60, y: a.y - innerHeight * 0.25 };
    pos.x = from.x + (a.x - from.x) * e;
    pos.y = from.y + (a.y - from.y) * e - Math.sin(Math.PI * e) * 120;
    hop = Math.sin(Math.PI * e);
    if (p >= 1) { mode = 'follow'; impact(a.x, a.y); ball.animate([{ transform: `translate3d(${pos.x}px,${pos.y}px,0) scale(1.35,.7)` }, { transform: `translate3d(${pos.x}px,${pos.y}px,0) scale(1)` }], { duration: 260, easing: 'ease-out' }); }
  } else if (mode === 'follow') {
    const t = target();
    const k = 1 - Math.pow(1 - 0.2, dt * 60);
    pos.x += (t.x - pos.x) * k; pos.y += (t.y - pos.y) * k;
    hop = t.hop;
    if (t.end !== landed) { landed = t.end; joinTarget.classList.toggle('is-landed', landed); }
    if (t.seg !== seg) {
      const s = stops[Math.max(t.seg, seg)];
      if (s && Math.abs(t.seg - seg) === 1) { impact(s.x, s.y); if (s.el) s.el.parentElement.classList.add('ball-hit'); }
      seg = t.seg;
    }
  }
  lift += (hop - lift) * 0.2;
  const prev = hist[(hi + HN - 1) % HN];
  const speed = filled ? Math.hypot(pos.x - prev.x, pos.y - prev.y) : 0;
  // when nothing is moving, skip all style writes so scrolling stays smooth
  still = speed < 0.05 && mode !== 'intro' ? still + 1 : 0;
  if (still > 30) { requestAnimationFrame(frame); return; }
  rot += speed * 2.2;
  sx = 1 + lift * 0.28;
  ball.style.transform = `translate3d(${pos.x}px,${pos.y}px,0) scale(${sx})`;
  ball.style.setProperty('--rot', `${rot}deg`);
  shadow.style.transform = `translate3d(${pos.x + lift * 14}px,${pos.y + 22 + lift * 46}px,0) scale(${1 - lift * 0.4})`;
  shadow.style.opacity = mode === 'idle' ? 0 : (0.5 - lift * 0.3);
  hist[hi].x = pos.x; hist[hi].y = pos.y; hi = (hi + 1) % HN; filled = Math.min(HN, filled + 1);
  const fade = Math.min(1, speed / 14);
  trail.forEach((tr, i) => {
    const back = Math.min(filled, (i + 1) * 3);
    const h = hist[(hi - back + HN * 2) % HN];
    tr.el.style.transform = `translate3d(${h.x}px,${h.y}px,0) scale(${1 - i * 0.11})`;
    tr.el.style.opacity = mode === 'idle' ? 0 : fade * (0.5 - i * 0.065);
  });
  requestAnimationFrame(frame);
}

function startBall() {
  if (reduced) return;
  layout();
  ball.classList.add('is-on');
  if (scrollY < 40) { mode = 'intro'; introT0 = performance.now(); } else { mode = 'follow'; const t = target(); pos.x = t.x; pos.y = t.y; seg = t.seg; }
  requestAnimationFrame(frame);
}
const startWhenReady = () => setTimeout(startBall, 650);
(heroImg.complete && heroImg.naturalWidth) ? startWhenReady() : heroImg.addEventListener('load', startWhenReady, { once: true });
// phones resize the viewport when the address bar hides or shows; only re-measure when the width changes
window.addEventListener('resize', () => { if (document.documentElement.clientWidth !== lastW) queueLayout(); });
window.addEventListener('load', queueLayout);
if ('ResizeObserver' in window) new ResizeObserver(queueLayout).observe($('#home'));
document.fonts?.ready.then(queueLayout);

/* ---------------- scroll: nav + parallax ---------------- */
const hint = $('#scrollHint');
let ticking = false; let navSolid = null;
function onScroll() {
  ticking = false;
  const y = scrollY;
  const solid = y > 30;
  if (solid !== navSolid) { navSolid = solid; nav.classList.toggle('is-solid', solid); }
  if (hint) hint.style.opacity = y > 60 ? 0 : 1;
  if (!reduced && y < innerHeight * 1.2) {
    hero.style.setProperty('--word-y', `${y * 0.25}px`);
    hero.style.setProperty('--court-y', `${y * 0.12}px`);
  }
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
if (finePointer && !reduced) {
  hero.addEventListener('pointermove', () => {
    parX = mx * -8; parY = my * -6;
    player.style.setProperty('--px', `${parX}px`); player.style.setProperty('--py', `${parY}px`);
    still = 0;
  });
}

/* ---------------- legal routes ---------------- */
const main = $('#home'); const legal = $('#legal'); const roster = $('#roster');
function renderRoster() {
  const n = poolNames.length; const left = Math.max(0, cap - n);
  roster.innerHTML = `
    <div class="wrap roster__wrap">
      <a class="back" href="#players">← Back to home</a>
      <p class="eyebrow">ITE Slam · Season 2</p>
      <h1 class="roster__title">The <em>Draft Pool</em></h1>
      <p class="lead">Every confirmed player for Season 2. All of them will be drafted into one of the eight teams.</p>
      <div class="roster__stats">
        <div><b>${n}</b><span>Confirmed</span></div>
        <div><b>${left}</b><span>Spots left</span></div>
        <div><b>${cap}</b><span>Total spots</span></div>
      </div>
      <div class="pool__bar"><span style="width:${cap ? Math.min(100, (n / cap) * 100) : 0}%"></span></div>
      ${n ? `<label class="roster__search"><span class="sr">Search players</span><input id="rosterQ" type="search" placeholder="Search a name" autocomplete="off" /></label>
      <ol class="roster__grid" id="rosterGrid">${poolNames.map((x, i) => `<li class="pc" data-q="${esc(x.toLowerCase())}" style="--i:${Math.min(i, 30)}"><span class="pc__no">${String(i + 1).padStart(2, '0')}</span><span class="pc__mono">${esc(initials(x))}</span><span class="pc__name">${esc(x)}</span></li>`).join('')}</ol>
      <p class="roster__none" id="rosterNone" hidden>No player matches that name.</p>`
      : '<p class="roster__empty">Registrations are open. The first confirmed names will appear here soon.</p>'}
      <div class="roster__cta">
        ${left ? `<a class="btn btn--gold" href="${esc(regOpen ? event.registrationUrl : '#join')}"${regOpen ? ' target="_blank" rel="noopener"' : ''}>Register for Season 2</a>` : ''}
        <a class="btn btn--ghost" href="${esc(contact.whatsappGroup)}" target="_blank" rel="noopener">Join the WhatsApp community</a>
      </div>
    </div>`;
  const q = $('#rosterQ');
  if (q) q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase(); let shown = 0;
    $$('.pc', roster).forEach((c) => { const ok = !v || c.dataset.q.includes(v); c.hidden = !ok; shown += ok; });
    $('#rosterNone').hidden = shown > 0;
  });
}
function route() {
  if (location.hash === '#/players') {
    renderRoster();
    roster.hidden = false; legal.hidden = true; main.hidden = true; layer.style.display = 'none';
    navSolid = true; nav.classList.add('is-solid'); window.scrollTo(0, 0);
    document.title = 'Season 2 Players · ITE Slam';
    return;
  }
  if (!roster.hidden && !/^#\/(privacy|terms|cookies)$/.test(location.hash)) {
    roster.hidden = true; main.hidden = false; layer.style.display = '';
    document.title = 'ITE Slam Season 2 · International Tennis Excellence, Hyderabad';
    layout();
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    return;
  }
  roster.hidden = true;
  const m = location.hash.match(/^#\/(privacy|terms|cookies)$/);
  if (m) {
    legal.innerHTML = renderLegal(m[1], contact.email);
    legal.hidden = false; main.hidden = true; layer.style.display = 'none';
    navSolid = true; nav.classList.add('is-solid'); window.scrollTo(0, 0);
    document.title = `${m[1][0].toUpperCase() + m[1].slice(1)} · ITE`;
  } else if (!legal.hidden) {
    legal.hidden = true; main.hidden = false; layer.style.display = '';
    document.title = 'ITE Slam Season 2 · International Tennis Excellence, Hyderabad';
    layout();
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
}
window.addEventListener('hashchange', route);
route();
