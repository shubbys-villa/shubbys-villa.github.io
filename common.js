/* Shared by the page designs: contacts, prices, language, photo viewer. */

/* ===== The only things to fill in ===== */
const CONTACT = {
  whatsapp: '34688678832',   // the one number, for messages and calls: digits with country code, e.g. 255700000000
  instagram: 'shubbys_villa'   // profile name without @
};
const PRICES = {  // the main price of each offer on the page (user, 2026-12-19); a missing one shows "Ask for price"
  overnight: 'TZS 180,000',            // per night, 2 people
  decoration: 'TZS 80,000',            // room decoration, overnight guests only
  events: 'TZS 180,000 – 300,000',     // parties and day events; the table by group size is in the page
  picnic: 'TZS 300,000'                // painting picnic for 4 people
};
/* ===================================== */

(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const make = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  let lang = 'en';

  /* Icons */
  const line = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"';
  document.body.prepend(make(`<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
    <symbol id="i-wa" ${line}><path d="M3 21l1.7-4.8A8.6 8.6 0 1 1 8 19.4z"/><path d="M8.800 8.4c.2-.5.5-.5.9-.5l.6.1.9 2.1-.7.9c.7 1.4 1.8 2.4 3.3 3.1l.8-.9 2.1 1c0 .9-.6 1.7-1.6 1.9-2.600.3-6.600-3-6.900-5.700 0-.8.2-1.4.6-2z"/></symbol>
    <symbol id="i-phone" ${line}><path d="M5 3h4l2 5-2.500 1.600a11 11 0 0 0 5.900 5.900L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></symbol>
    <symbol id="i-insta" ${line}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.300" cy="6.700" r=".6"/></symbol>
    <symbol id="i-photo" ${line}><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.500" cy="9.500" r="1.700"/><path d="M21 16l-5-5-9 9"/></symbol>
    <symbol id="i-video" ${line}><rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 10.500l6-3.500v10l-6-3.500z"/></symbol>
    <symbol id="i-pin" ${line}><path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></symbol>
    <symbol id="i-pool" ${line}><path d="M2 19c2 0 2-1.500 5-1.500s3 1.500 5 1.500 2-1.500 5-1.500 3 1.500 5 1.500M2 15c2 0 2-1.500 5-1.500s3 1.500 5 1.500 2-1.500 5-1.500 3 1.500 5 1.500M8 13V5a2 2 0 0 1 4 0M15 13V5a2 2 0 0 1 4 0M8 9h7"/></symbol>
    <symbol id="i-hut" ${line}><path d="M2 11l10-8 10 8M5 9v12M19 9v12M8 21v-5h8v5M9 8h6"/></symbol>
    <symbol id="i-bed" ${line}><path d="M3 20V6M3 15h18v5M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/></symbol>
    <symbol id="i-kitchen" ${line}><path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM3 10h18M9 6V4M12 7V3M15 6V4"/></symbol>
    <symbol id="i-fire" ${line}><path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2.500 1.500-4 2.500-5 0 2 1 3 2 3 2 0 .5-5 1.500-9z"/></symbol>
    <symbol id="i-sunbed" ${line}><path d="M3 18h18M4 14h11l4-6M6 14v4M16 12.500V18"/><circle cx="18" cy="4.500" r="1.500"/></symbol>
    <symbol id="i-leaf" ${line}><path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15zM5 19l8-8"/></symbol>
    <symbol id="i-sofa" ${line}><path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 18v2M19 18v2"/></symbol>
    <symbol id="i-bath" ${line}><path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/></symbol>
    <symbol id="i-wifi" ${line}><path d="M2 9a15 15 0 0 1 20 0M5 12.500a10 10 0 0 1 14 0M8.500 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.500" r="1"/></symbol>
    <symbol id="i-snow" ${line}><path d="M12 2v20M3.500 7l17 10M3.500 17l17-10M9 4l3 2 3-2M9 20l3-2 3 2"/></symbol>
    <symbol id="i-shield" ${line}><path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></symbol>
    <symbol id="i-drink" ${line}><path d="M6 6h12l-1.500 14a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1zM6.500 11h11M13 6l2-4h3"/></symbol>
    <symbol id="i-cup" ${line}><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 2.500v3M12 2.500v3"/></symbol>
    <symbol id="i-towel" ${line}><path d="M3 4h18M6 4v15a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4M6 9h12M6 12h12"/></symbol>
    <symbol id="i-robe" ${line}><path d="M9 3l3 5 3-5 4 3-2 5v10H7V11L5 6zM12 8v13M7 14h5"/></symbol>
    <symbol id="i-clock" ${line}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="i-people" ${line}><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.500"/><path d="M16 14.200a5 5 0 0 1 5 4.800"/></symbol>
    <symbol id="i-nonight" ${line}><path d="M19 14.500A8 8 0 1 1 9.500 5a6.500 6.500 0 0 0 9.500 9.500zM3 3l18 18"/></symbol>
    <symbol id="i-palette" ${line}><path d="M12 3a9 9 0 0 0 0 18c1.500 0 2-1 2-2s-1-1.500-1-2.500 1-1.500 2-1.500h2a4 4 0 0 0 4-4c0-4.500-4-8-9-8z"/><circle cx="7.500" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.500" r="1"/></symbol>
    <symbol id="i-cake" ${line}><path d="M4 21h16v-8H4zM4 16.500c2 1.500 4 1.500 6 0s4-1.500 6 0 3 1 4 0M12 13V9M12 6.500a1.500 1.500 0 0 1-1.500-1.500C10.500 4 12 2.500 12 2.500S13.500 4 13.500 5A1.500 1.500 0 0 1 12 6.500z"/></symbol>
    <symbol id="i-food" ${line}><path d="M6 3v7a2 2 0 0 0 4 0V3M8 3v18M17 3c-2 0-3 3-3 6s1 4 3 4v8"/></symbol>
    <symbol id="i-fruit" ${line}><path d="M12 7.500c-3-2-8-1-8 4.500 0 5 3 9 5 9 1 0 2-.500 3-.500s2 .500 3 .500c2 0 5-4 5-9 0-5.500-5-6.500-8-4.500zM12 7.500c0-2 1-4 3-4.500"/></symbol>
    <symbol id="i-spark" ${line}><path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 15.500l.800 2.200 2.200.800-2.200.800-.800 2.200-.800-2.200-2.200-.800 2.200-.800z"/></symbol>
    <symbol id="i-balloon" ${line}><path d="M12 3a6 6 0 0 1 6 6c0 4-3 7-6 7s-6-3-6-7a6 6 0 0 1 6-6zM11 16h2l-1 2zM12 18c0 2-2 2-2 4"/></symbol>
    <symbol id="i-cart" ${line}><path d="M3 4h2l2.500 11h11L21 7H6.500"/><circle cx="9" cy="19.500" r="1.500"/><circle cx="18" cy="19.500" r="1.500"/></symbol>
    <symbol id="i-hospital" ${line}><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></symbol>
  </svg>`));

  /* Price and "ask" button of every activity */
  $$('[data-service]').forEach(card => {
    const slot = $('[data-slot]', card) || card;
    const value = PRICES[card.dataset.service];
    const price = make('<span class="price"></span>');
    price.textContent = value || 'Ask for price';
    if (!value) price.dataset.sw = 'Uliza bei';
    const ask = make('<a class="btn ask" href="#contact" data-contact="whatsapp" data-sw="Uliza kuhusu hii">Ask about this</a>');
    ask.dataset.topic = card.dataset.service;
    slot.append(price, ask);
  });

  $$('[data-sw]').forEach(el => el.dataset.en = el.textContent);

  /* Contacts */
  function message(topic, dates = '') {
    const name = topic ? $(`[data-service="${topic}"] h3`).textContent : '';
    // blanks to fill in, one per line; the space after each colon is where the client types
    return (lang === 'sw'
      ? [`Habari! Ningependa kuweka nafasi Shubby's Villa${name ? ': ' + name : ''}.`, '', 'Tarehe: ' + dates, 'Idadi ya wageni: ', 'Sababu ya kukaa au sherehe: ']
      : [`Hello! I would like to book Shubby's Villa${name ? ': ' + name : ''}.`, '', 'Date(s): ' + dates, 'Number of guests: ', 'Purpose of the stay or event: ']).join('\n');
  }
  const chatLink = text => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
  window.pageDatesLink = dates => chatLink(message('', dates));      // the free dates: the days chosen are filled in

  function setContactLinks() {
    $$('a[data-contact]').forEach(a => {
      const kind = a.dataset.contact;
      if (kind === 'call' || !CONTACT[kind]) return;
      a.href = kind === 'whatsapp' ? chatLink(message(a.dataset.topic)) : `https://instagram.com/${CONTACT.instagram}`;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  let toastTimer;
  function toast(text) {
    $('.toast')?.remove();
    const t = make('<div class="toast" role="status"></div>');
    t.textContent = text;
    document.body.append(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), 3000);
  }

  /* A web link cannot reliably start a WhatsApp call, so: open the chat and say where the call button is. */
  const callBox = make(`<dialog id="callbox">
    <svg aria-hidden="true"><use href="#i-phone"/></svg>
    <p></p>
    <a target="_blank" rel="noopener"></a>
    <button type="button"></button>
  </dialog>`);
  document.body.append(callBox);
  $('button', callBox).addEventListener('click', () => callBox.close());
  $('a', callBox).addEventListener('click', () => callBox.close());

  function openCall() {
    const sw = lang === 'sw';
    $('p', callBox).textContent = sw
      ? 'WhatsApp itafunguka. Gusa alama ya simu 📞 juu ili kutupigia.'
      : 'WhatsApp will open. Tap the phone icon 📞 at the top to call us.';
    const a = $('a', callBox);
    a.href = chatLink(message());
    a.textContent = sw ? 'Fungua WhatsApp' : 'Open WhatsApp';
    $('button', callBox).textContent = sw ? 'Funga' : 'Close';
    callBox.showModal();
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-contact]');
    if (!a) return;
    const kind = a.dataset.contact;
    if (!CONTACT[kind === 'call' ? 'whatsapp' : kind]) {
      e.preventDefault();
      toast(lang === 'sw' ? 'Mawasiliano yanakuja hivi karibuni.' : 'Contact details are coming soon.');
    } else if (kind === 'call') {
      e.preventDefault();
      openCall();
    }
  });

  /* Language */
  function setLang(next, remember) {
    lang = next;
    document.documentElement.lang = lang;
    $$('[data-sw]').forEach(el => el.textContent = el.dataset[lang]);
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    setContactLinks();
    window.pageLang = lang;                       // for the availability calendar, which draws its own text
    document.dispatchEvent(new Event('langchange'));
    if (remember) try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, true)));
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const asked = new URLSearchParams(location.search).get('lang');   // ?lang=sw shares the Swahili page
  setLang([asked, saved, (navigator.language || '').slice(0, 2)].find(l => l === 'en' || l === 'sw') || 'en');

  /* Photo filter */
  function filterPhotos(chip) {
    $$('[data-filter]').forEach(c => c.setAttribute('aria-pressed', c === chip));
    $$('[data-cat]').forEach(s => s.hidden = chip.dataset.filter !== 'all' && s.dataset.cat !== chip.dataset.filter);
    const first = $$('[data-cat]').find(s => !s.hidden);
    $$('[data-cat]').forEach(s => s.classList.toggle('first', s === first));
    const grid = $('#grid');
    if (grid) grid.scrollLeft = 0;                // phones: the photos are one row, start again at the first one
    updateCount();
  }
  /* Phones: "2 / 7" under the single photo that is shown (the row scrolls sideways) */
  function updateCount() {
    const grid = $('#grid'), out = $('#count');
    if (!grid || !out) return;
    const slides = $$('[data-cat]').filter(s => !s.hidden);
    const width = slides[0]?.getBoundingClientRect().width || 1;
    const at = Math.min(slides.length, Math.max(1, Math.round(grid.scrollLeft / (width + 8)) + 1));
    out.textContent = slides.length ? at + ' / ' + slides.length : '';
  }
  $('#grid')?.addEventListener('scroll', updateCount, {passive: true});
  $$('[data-filter]').forEach(chip => chip.addEventListener('click', () => filterPhotos(chip)));
  const chosen = $('[data-filter][aria-pressed="true"]');
  if (chosen) filterPhotos(chosen);

  /* Full-screen viewer for every button with data-full */
  const shots = $$('button[data-full]');
  const viewer = make(`<dialog id="viewer" aria-label="Photo"><img alt="">
    <button type="button" class="x" aria-label="Close">×</button>
    <button type="button" class="prev" aria-label="Previous photo">‹</button>
    <button type="button" class="next" aria-label="Next photo">›</button></dialog>`);
  document.body.append(viewer);
  const big = $('img', viewer);
  let current = 0;
  function show(shot) {
    current = shots.indexOf(shot);
    big.src = shot.dataset.full;
    big.alt = $('img', shot)?.alt || '';
  }
  function step(d) {
    const visible = shots.filter(s => !s.hidden && s.getClientRects().length);
    const i = visible.indexOf(shots[current]);
    show(visible[(i + d + visible.length) % visible.length]);
  }
  shots.forEach(s => s.addEventListener('click', () => { show(s); viewer.showModal(); }));
  $('.x', viewer).addEventListener('click', () => viewer.close());
  $('.prev', viewer).addEventListener('click', () => step(-1));
  $('.next', viewer).addEventListener('click', () => step(1));
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  let startX = null;
  viewer.addEventListener('touchstart', e => startX = e.touches.length === 1 ? e.touches[0].clientX : null, {passive: true});
  viewer.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }, {passive: true});

  /* One video at a time */
  $$('video').forEach(v => v.addEventListener('play', () => $$('video').forEach(o => o !== v && o.pause())));
})();
