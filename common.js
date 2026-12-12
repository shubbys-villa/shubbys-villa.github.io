/* Shared by the page designs: contacts, prices, language, photo viewer. */

/* ===== The only things to fill in ===== */
const CONTACT = {
  whatsapp: '34688678832',   // the one number, for messages and calls: digits with country code, e.g. 255700000000
  instagram: 'shubbys_villa'   // profile name without @
};
const PRICES = {  // text shown to clients, e.g. 'TZS 180,000'; empty = "Ask for price"
  overnight: '', birthday: '', bridal: '', babyshower: '', party: '', gathering: ''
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
  function message(topic) {
    const name = topic ? $(`[data-service="${topic}"] h3`).textContent : '';
    return lang === 'sw'
      ? `Habari! Nimeona ukurasa wa Shubby's Villa.${name ? ' Nataka kuuliza kuhusu: ' + name + '.' : ' Ningependa kupata maelezo zaidi.'}`
      : `Hello! I saw the Shubby's Villa page.${name ? ' I would like to ask about: ' + name + '.' : ' I would like to know more.'}`;
  }
  const chatLink = text => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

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
    if (remember) try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, true)));
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const asked = new URLSearchParams(location.search).get('lang');   // ?lang=sw shares the Swahili page
  setLang([asked, saved, (navigator.language || '').slice(0, 2)].find(l => l === 'en' || l === 'sw') || 'en');

  /* Photo filter */
  $$('[data-filter]').forEach(chip => chip.addEventListener('click', () => {
    $$('[data-filter]').forEach(c => c.setAttribute('aria-pressed', c === chip));
    $$('[data-cat]').forEach(s => s.hidden = chip.dataset.filter !== 'all' && s.dataset.cat !== chip.dataset.filter);
  }));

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
