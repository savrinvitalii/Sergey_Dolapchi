(function () {
  var cfg = window.SITE_CONFIG || {};

  // Контакты: показываем только заполненные поля
  var items = [];
  if (cfg.phone) items.push(['a', 'tel:' + cfg.phone.replace(/[^\d+]/g, ''), '📞 ' + cfg.phone]);
  if (cfg.email) items.push(['a', 'mailto:' + cfg.email, '✉️ ' + cfg.email]);
  if (cfg.telegram) items.push(['a', cfg.telegram, 'Telegram']);
  if (cfg.whatsapp) items.push(['a', cfg.whatsapp, 'WhatsApp']);
  if (cfg.viber) items.push(['a', cfg.viber, 'Viber']);
  if (cfg.instagram) items.push(['a', cfg.instagram, 'Instagram']);
  if (cfg.address) items.push(['span', '', '📍 ' + cfg.address]);
  if (items.length) {
    var box = document.getElementById('contact-list');
    items.forEach(function (it) {
      var el = document.createElement(it[0]);
      if (it[0] === 'a') { el.href = it[1]; if (/^https?:/.test(it[1])) { el.target = '_blank'; el.rel = 'noopener'; } }
      el.textContent = it[2];
      box.appendChild(el);
    });
    ['contacts', 'nav-contacts', 'hero-contacts'].forEach(function (id) { document.getElementById(id).hidden = false; });
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  // Фильтр
  var cards = [].slice.call(document.querySelectorAll('.card'));
  var chips = [].slice.call(document.querySelectorAll('.chip'));
  var shown = document.getElementById('shown');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
      var f = chip.dataset.filter, n = 0;
      cards.forEach(function (card) {
        var ok = f === 'all' || card.dataset.cat === f;
        card.hidden = !ok; if (ok) n++;
      });
      shown.textContent = n;
    });
  });

  // Просмотр фото
  var lb = document.getElementById('lightbox');
  var img = document.getElementById('lb-img');
  var title = document.getElementById('lb-title');
  var desc = document.getElementById('lb-desc');
  var idx = 0, lastFocus = null;

  function visible() { return cards.filter(function (c) { return !c.hidden; }); }
  function show(i) {
    var list = visible();
    if (!list.length) return;
    idx = (i + list.length) % list.length;
    var c = list[idx], im = c.querySelector('img');
    img.src = im.src; img.alt = im.alt;
    title.textContent = c.dataset.title; desc.textContent = c.dataset.desc;
  }
  function open(card) {
    lastFocus = document.activeElement;
    var list = visible(); lb.hidden = false;
    document.body.style.overflow = 'hidden';
    show(list.indexOf(card));
    lb.querySelector('.lb-close').focus();
  }
  function close() {
    lb.hidden = true; document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  cards.forEach(function (card) {
    card.addEventListener('click', function () { open(card); });
    card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); } });
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  var sx = null;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  });
})();
