/* Reads weddingConfig (js/config.js) and builds the whole page. */
(function () {
  const C = weddingConfig;
  const $ = (s) => document.querySelector(s);
  const get = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), C);
  const pad = (n) => String(n).padStart(2, '0');
  const mapsLink = (l) => (l.mapsUrl && l.mapsUrl.startsWith('http')) ? l.mapsUrl
    : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.address);

  /* ---- Dates (parsed from the ISO string, so the day never shifts with the visitor's timezone) ---- */
  const [Y, M, D] = C.wedding.dateTime.slice(0, 10).split('-').map(Number);
  const fmtDate = (y, m, d) => `${d} ${C.months[m - 1]} ${y}`;
  const weddingMs = Date.parse(C.wedding.dateTime);

  /* ---- 1. Fill text from data-i / data-ph / data-label ---- */
  function render() {
    document.title = C.ui.pageTitle;
    document.querySelectorAll('[data-i]').forEach((el) => { el.textContent = get(el.dataset.i) || ''; });
    document.querySelectorAll('[data-ph]').forEach((el) => { el.placeholder = get(el.dataset.ph) || ''; });
    document.querySelectorAll('[data-label]').forEach((el) => el.setAttribute('aria-label', get(el.dataset.label)));

    const dateStr = fmtDate(Y, M, D);
    $('#heroDate').textContent = dateStr;
    $('#footDate').textContent = dateStr;
    $('#hero').style.backgroundImage = `url("${C.images.hero}")`;
    $('#rsvp').style.backgroundImage = `url("${C.images.rsvp}")`;
    $('#stripImg').src = C.images.strip;

    // RSVP deadline
    const [dy, dm, dd] = C.wedding.rsvpDeadline.split('-').map(Number);
    $('#rsvpDeadline').textContent = C.ui.rsvp.deadline.replace('{date}', fmtDate(dy, dm, dd));
    $('#sealImg').src = C.images.seal;
    $('#callaImg').src = C.images.flower;
    $('#envelopeBtn').style.setProperty('--env-tex', `url("${C.images.envelope}")`);

    // optional section backgrounds from config.backgrounds
    const B = C.backgrounds || {};
    const ids = { intro: '#intro', countdown: '#countdown', schedule: '#schedule', gallery: '#gallery', dress: '#dress', footer: 'footer' };
    Object.keys(ids).forEach((k) => {
      if (!B[k]) return;
      const el = $(ids[k]); el.classList.add('bgimg');
      const o = k === 'intro' ? (B.introOverlay ?? 0.55) : (B.overlay ?? 0.8);
      el.style.backgroundImage = `linear-gradient(rgba(43,16,16,${o}),rgba(43,16,16,${o})),url("${B[k]}")`;
    });
    plaque(); calendar(); venues(); timeline(); dressCode();
  }

  /* Scalloped ivory plaque with a dotted inner border (SVG, generated) */
  function plaque() {
    const svg = $('#plaqueSvg'), n = 44, cx = 200, cy = 240, rx = 178, ry = 218;
    let s = '<defs><filter id="p"><feTurbulence baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .4 0 0 0 0 .3 0 0 0 .09 0"/></filter></defs>';
    let circles = '';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      circles += `<circle cx="${cx + rx * Math.cos(a)}" cy="${cy + ry * Math.sin(a)}" r="14"/>`;
    }
    s += `<g fill="#F7F2E9"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>${circles}</g>`;
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" filter="url(#p)" opacity=".8"/>`;
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx - 14}" ry="${ry - 14}" fill="none" stroke="#B8975A" stroke-width="1.4" stroke-dasharray="1 7" stroke-linecap="round"/>`;
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx - 26}" ry="${ry - 26}" fill="none" stroke="#B8975A" stroke-width=".6"/>`;
    svg.innerHTML = s;
  }

  /* Calendar-style date display */
  function calendar() {
    const first = (new Date(Date.UTC(Y, M - 1, 1)).getUTCDay() + 6) % 7; // Monday first
    const days = new Date(Date.UTC(Y, M, 0)).getUTCDate();
    let h = `<p class="cal-title">${C.monthsNominative[M - 1]} ${Y}</p><div class="cal-grid">`;
    C.weekdaysShort.forEach((w) => (h += `<span class="h">${w}</span>`));
    for (let i = 0; i < first; i++) h += '<span></span>';
    for (let d = 1; d <= days; d++) h += `<span class="${d === D ? 'on' : ''}">${d}</span>`;
    $('#calendar').innerHTML = h + '</div>';

    // "Add to calendar": generates a .ics file that works on iPhone, Android and desktop
    $('#addCal').addEventListener('click', () => {
      const f = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '');
      const end = weddingMs + C.wedding.durationHours * 3600000;
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding//HY', 'BEGIN:VEVENT',
        'UID:' + C.rsvp.invitationId + '@wedding', 'DTSTAMP:' + f(Date.now()),
        'DTSTART:' + f(weddingMs), 'DTEND:' + f(end),
        'SUMMARY:' + C.ui.calendar.eventTitle + ' — ' + C.couple.names,
        'LOCATION:' + C.locations.ceremony.address.replace(/,/g, '\\,'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      a.download = 'wedding.ics';
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  /* Ceremony + reception */
  // thin gold line icons: church for the ceremony, prosecco glasses for the reception
  const ICONS = {
    ceremony: '<svg class="v-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3v9M28.5 7h7M25 28l7-15 7 15M26 28v8M38 28v8M26 36H14v20M38 36h12v20M9 56h46M27 56V46a5 5 0 0 1 10 0v10"/><circle cx="32" cy="24" r="2"/></svg>',
    reception: '<svg class="v-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5v5M25 8l2 3M39 8l-2 3"/><g transform="translate(23 32) rotate(-14)"><path d="M-5-20L-4-3Q0 3 4-3L5-20ZM0 3V20M-6 21H6M-4.5-11H4.5"/><circle cx="-1" cy="-6" r=".8"/><circle cx="1.5" cy="-9" r=".8"/></g><g transform="translate(41 32) rotate(14)"><path d="M-5-20L-4-3Q0 3 4-3L5-20ZM0 3V20M-6 21H6M-4.5-11H4.5"/><circle cx="1" cy="-6" r=".8"/><circle cx="-1.5" cy="-9" r=".8"/></g></svg>'
  };
  function venues() {
    $('#venues').innerHTML = `<h2 class="script">${C.ui.venues.title}</h2>` + ['ceremony', 'reception'].map((k) => {
      const l = C.locations[k];
      return `<article class="venue">${ICONS[k]}<h3>${l.heading}</h3><p class="time">${l.time}</p><div class="rule"></div>
        <p>${l.name}</p><p>${l.address}</p>
        <a class="btn dark" href="${mapsLink(l)}" target="_blank" rel="noopener">${C.ui.venues.map}</a></article>`;
    }).join('');
  }

  function timeline() {
    $('#timeline').innerHTML = C.schedule.map((s) =>
      `<li><span class="t">${s.time}</span><div><h3>${s.title}</h3><p>${s.description}</p></div></li>`).join('');
  }

  function dressCode() {
    const d = C.dressCode;
    $('#swatches').innerHTML = d.palette.map((c) => `<span style="background:${c}"></span>`).join('');
    $('#avoid').textContent = d.avoid || '';
    $('#dressImgs').innerHTML = (d.images || []).map((u) => `<img src="${u}" alt="" loading="lazy">`).join('');
  }

  /* ---- 2. Countdown ---- */
  function countdown() {
    const tick = () => {
      let diff = weddingMs - Date.now();
      if (diff <= 0) { $('#count').hidden = true; $('#cdDone').hidden = false; return false; }
      const s = Math.floor(diff / 1000);
      $('#cd-d').textContent = Math.floor(s / 86400);
      $('#cd-h').textContent = pad(Math.floor(s % 86400 / 3600));
      $('#cd-m').textContent = pad(Math.floor(s % 3600 / 60));
      $('#cd-s').textContent = pad(s % 60);
      return true;
    };
    if (tick()) { const t = setInterval(() => { if (!tick()) clearInterval(t); }, 1000); }
  }

  /* ---- 3. Music ---- */
  const audio = $('#audio'), vinyl = $('#vinyl');
  let musicOk = true;
  function setPlaying(on) {
    vinyl.classList.toggle('playing', on);
    vinyl.setAttribute('aria-label', on ? C.ui.music.pause : C.ui.music.play);
    vinyl.title = vinyl.getAttribute('aria-label');
  }
  function startMusic() {
    setPlaying(false);
    if (!musicOk || !C.music.file) return;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }
  audio.src = C.music.file || '';
  audio.addEventListener('error', () => {      // missing/unsupported file: keep the vinyl, dimmed
    musicOk = false; setPlaying(false); vinyl.classList.add('missing'); vinyl.title = C.ui.music.missing;
  });
  vinyl.addEventListener('click', () => {
    if (!musicOk) return;
    if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => {});
    else { audio.pause(); setPlaying(false); }
  });

  function showVinyl() {
    vinyl.style.opacity = '0'; vinyl.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => { vinyl.style.opacity = ''; }));
  }

  /* Sections fade and slide up as they are scrolled into view */
  function reveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.page > section:not(.hero), .page > footer').forEach((el) => { el.classList.add('reveal'); io.observe(el); });
  }

  /* ---- 4. Envelope ---- */
  function envelope() {
    const btn = $('#envelopeBtn');
    btn.addEventListener('click', () => {
      if (btn.classList.contains('open')) return;
      btn.classList.add('open');
      startMusic();                                   // allowed: it follows a user click
      const intro = $('#intro');
      setTimeout(() => {                         // 1) flap and card finished: envelope drifts away
        intro.classList.add('leaving');
        document.body.classList.add('opened');   //    invitation starts to fade in
        window.scrollTo(0, 0);
      }, 2400);
      setTimeout(() => {                         // 2) whole intro screen dissolves
        intro.classList.add('gone');
        document.body.classList.remove('locked');
        showVinyl();                             // 3) the vinyl appears only now, on the main page
      }, 3000);
    });
  }

  /* ---- 5. Gallery + lightbox ---- */
  function gallery() {
    const imgs = C.gallery, G = C.ui.gallery;
    const lbl = (i) => `${G.imageAlt} ${i + 1}`;
    const pola = (u, i) => `<button type="button" class="pola" data-n="${i}" aria-label="${lbl(i)}"><img src="${u}" alt="" loading="lazy"></button>`;
    // vintage gold oval frame (SVG) around the first photo
    const frame = `<button type="button" class="frame" data-n="0" aria-label="${lbl(0)}">
      <span class="photo-oval"><img src="${imgs[0]}" alt="" loading="lazy"></span><img class="frame-img" src="${C.images.frame}" alt=""></button>`;
    $('#grid').innerHTML = `<div class="vintage">${frame}<div class="stack">${imgs.slice(1, 3).map((u, k) => pola(u, k + 1)).join('')}</div></div>` +
      (imgs.length > 3 ? `<div class="more">${imgs.slice(3).map((u, k) => pola(u, k + 3)).join('')}</div>` : '');
    const lb = $('#lightbox'), img = $('#lbImg'); let cur = 0, opener = null;
    const show = (n) => { cur = (n + imgs.length) % imgs.length; img.src = imgs[cur]; img.alt = `${C.ui.gallery.imageAlt} ${cur + 1}`; };
    const open = (n, from) => { opener = from; show(n); lb.hidden = false; $('#lbClose').focus(); };
    const close = () => { lb.hidden = true; if (opener) opener.focus(); };
    $('#grid').addEventListener('click', (e) => { const b = e.target.closest('[data-n]'); if (b) open(+b.dataset.n, b); });
    $('#lbClose').onclick = close; $('#lbPrev').onclick = () => show(cur - 1); $('#lbNext').onclick = () => show(cur + 1);
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1);
    });
  }

  /* ---- 6. RSVP ---- */
  function rsvp() {
    const R = C.ui.rsvp, form = $('#rsvpForm'), sel = $('#guests'), extra = $('#extraNames');
    const err = $('#formError'), btn = $('#sendBtn'), doneKey = 'rsvp-' + C.rsvp.invitationId;
    const attend = () => (form.querySelector('[name=attend]:checked') || {}).value;
    const showErr = (t) => { err.textContent = t; err.hidden = false; };

    // number of people: dropdown 1..rsvp.maxGuests (set maxGuests to 4 in config.js)
    for (let i = 1; i <= C.rsvp.maxGuests; i++) sel.add(new Option(`${i} ${R.guestWord}`, i));
    // companions' names: ONE fixed box, so the panel never changes size
    extra.placeholder = R.companions || 'Ուղեկցողների անուն ազգանունները (ըստ ցանկության)';
    const names = () => { extra.disabled = +sel.value < 2; if (extra.disabled) extra.value = ''; };
    sel.addEventListener('change', names);
    form.querySelectorAll('[name=attend]').forEach((r) => r.addEventListener('change', () => {
      $('#guestsBox').hidden = attend() === 'no'; err.hidden = true; names();
    }));

    function thank(a) { $('#thanks').textContent = a === 'yes' ? R.thanksYes : R.thanksNo; $('#thanks').hidden = false; form.classList.add('sent'); }
    try { if (localStorage.getItem(doneKey)) thank(localStorage.getItem(doneKey)); } catch (e) {}

    form.addEventListener('submit', async (e) => {
      e.preventDefault(); err.hidden = true;
      const a = attend(), name = $('#fullName').value.trim();
      if (!a) return showErr(R.errAttend);
      if (name.length < 2) { $('#fullName').focus(); return showErr(R.errName); }
      const side = (form.querySelector('[name=side]:checked') || {}).value;
      if (!side) return showErr(R.errSide);
      const url = C.integrations.googleAppsScriptUrl;
      if (!url || url.includes('PASTE_YOUR')) { console.error('Set integrations.googleAppsScriptUrl in config.js'); return showErr(R.errSend); }

      const payload = {
        invitationId: C.rsvp.invitationId, bride: C.couple.bride, groom: C.couple.groom,
        fullName: name, attendance: a, guests: a === 'yes' ? +sel.value : 0,
        extraNames: a === 'yes' && +sel.value > 1 ? extra.value.trim() : '',
        invitedBy: (side === 'groom' ? R.groomSide + ' (' + C.couple.groom + ')' : R.brideSide + ' (' + C.couple.bride + ')'), message: $('#message').value.trim()
      };
      btn.disabled = true; btn.textContent = R.sending;     // blocks double clicks
      try {
        // text/plain avoids a CORS preflight, which Apps Script cannot answer
        await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
        try { localStorage.setItem(doneKey, a); } catch (e) {}
        thank(a);
      } catch (x) {
        showErr(R.errSend); btn.disabled = false; btn.textContent = C.ui.rsvp.send;
      }
    });
  }

  render(); countdown(); envelope(); reveal(); gallery(); rsvp(); setPlaying(false);
})();