/* Logik website. Untuk ubah kandungan, edit js/content.js sahaja. */
(() => {
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/';
  const TONES = { graphic: '#D8C9B5', photography: '#C3C6B8', '3d': '#BFC3C9', animation: '#E0BFA8', game: '#CDBFC4', interactive: '#D9D3C4' };
  const cat = id => S.categories.find(c => c.id === id) || { label: id, short: id };

  const placeholder = (mark, text, tone) =>
    `<div class="ph"${tone ? ` style="--tone:${tone}"` : ''}><b aria-hidden="true">${esc(mark)}</b><small>${esc(text)}</small></div>`;
  const picture = (src, alt, fallback, eager) =>
    src ? `<img src="${esc(src)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">` : fallback;

  /* video: fail mp4/webm atau pautan YouTube */
  const video = (src, title) => {
    const yt = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    return yt
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="${esc(title)}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
      : `<video src="${esc(src)}" controls preload="metadata" playsinline></video>`;
  };

  let toastTimer;
  const toast = msg => {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  };

  /* ---------- projects ---------- */
  const projects = S.projects.filter(p => p.show);
  const used = S.categories.filter(c => projects.some(p => p.category === c.id));
  let filter = 'all';
  let visible = projects;

  const cover = (p, i) => picture(p.cover, p.title,
    placeholder(String(i + 1).padStart(2, '0'), 'Artwork coming soon', TONES[p.category]));
  const blurb = p => p.description || 'Project details and artwork will be added here.';
  const soft = p => p.software.join(' · ');

  function renderGallery() {
    visible = projects.filter(p => filter === 'all' || p.category === filter);
    $('#gallery').innerHTML = visible.map((p, i) => `
      <article class="card" style="--i:${i % 6}">
        <button type="button" class="card__media${p.fit === 'contain' ? ' is-contain' : ''}" data-open="${i}" aria-label="View project: ${esc(p.title)}">${cover(p, projects.indexOf(p))}</button>
        <div class="card__info">
          <span class="card__cat">${esc(cat(p.category).label)}</span>
          <h3>${esc(p.title)}</h3>
          <p>${esc(blurb(p))}</p>
          <span class="card__soft">${esc(soft(p))}</span>
          <button type="button" class="card__view" data-open="${i}">View Project →</button>
        </div>
      </article>`).join('') || '<p class="empty">Projects in this category will be added soon.</p>';
  }

  function setFilter(id) {
    filter = id;
    $$('#filters button').forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === id));
    renderGallery();
  }

  $('#filters').innerHTML = [{ id: 'all', short: 'All work' }, ...used].map(c =>
    `<button type="button" data-filter="${c.id}" aria-pressed="${c.id === 'all'}">${esc(c.short)}<sup>${c.id === 'all' ? projects.length : projects.filter(p => p.category === c.id).length}</sup></button>`).join('');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (b) setFilter(b.dataset.filter);
  });
  renderGallery();

  $('#areas').innerHTML = used.map(c =>
    `<li class="reveal"><button type="button" data-area="${c.id}">${esc(c.label)}<span aria-hidden="true">↗</span></button></li>`).join('');
  $('#areas').addEventListener('click', e => {
    const b = e.target.closest('[data-area]');
    if (!b) return;
    setFilter(b.dataset.area);
    $('#projects').scrollIntoView();
  });

  /* ---------- modal ---------- */
  const modal = $('#modal');
  let current = 0;
  const openModal = html => {
    $('#modalBody').innerHTML = html;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  };
  function showProject(i) {
    current = (i + visible.length) % visible.length;
    const p = visible[current];
    $('.modal__bar').querySelectorAll('[data-step]').forEach(b => b.hidden = visible.length < 2);
    openModal(`
      <div class="modal__head">
        <div><span class="card__cat">${esc(cat(p.category).label)}</span><h2 id="modalTitle">${esc(p.title)}</h2><p>${esc(blurb(p))}</p></div>
        <dl>
          <dt>Category</dt><dd>${esc(cat(p.category).label)}</dd>
          ${p.software.length ? `<dt>Software used</dt><dd>${esc(p.software.join(', '))}</dd>` : ''}
          ${p.link ? `<dt>Link</dt><dd><a class="card__view" href="${esc(p.link)}" target="_blank" rel="noopener">Open project ↗</a></dd>` : ''}
        </dl>
      </div>
      <div class="modal__media">
        ${p.video ? `<div class="video">${video(p.video, p.title)}</div>` : ''}
        ${p.cover ? picture(p.cover, p.title, '') : `<div class="main">${cover(p, projects.indexOf(p))}</div>`}
        <div class="${p.grid ? 'modal__grid' : 'modal__media'}">${p.images.map((src, n) => picture(src, `${p.title}, image ${n + 1}`, '')).join('')}</div>
      </div>`);
  }
  $('#gallery').addEventListener('click', e => {
    const b = e.target.closest('[data-open]');
    if (b) showProject(+b.dataset.open);
  });
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('[data-close]')) modal.close();
    const step = e.target.closest('[data-step]');
    if (step) showProject(current + +step.dataset.step);
  });
  modal.addEventListener('close', () => {
    $('#modalBody').innerHTML = '';   // hentikan video
    document.body.style.overflow = '';
  });

  /* ---------- skills ---------- */
  $('#tools').innerHTML = S.software.filter(t => t.show).map(t => `
    <li class="reveal">
      <span class="tool__icon" data-mark="${esc(t.mark)}">${t.icon ? `<img src="${ICON_BASE}${esc(t.icon)}" alt="" loading="lazy" width="30" height="30">` : esc(t.mark)}</span>
      <span><strong>${esc(t.name)}</strong><small>${esc(t.use)}</small></span>
    </li>`).join('');
  $$('.tool__icon img').forEach(img => img.addEventListener('error', () => {
    img.parentElement.textContent = img.parentElement.dataset.mark;
  }));
  $('#skillcols').innerHTML = S.skills.map(s =>
    `<div class="reveal"><h3>${esc(s.area)}</h3><ul>${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');

  /* ---------- FYP ---------- */
  const F = S.fyp;
  const tba = (v, msg) => v ? `<p>${esc(v)}</p>` : `<p class="tba">${esc(msg)}</p>`;
  $('#poster').innerHTML = picture(F.poster, `${F.title || 'FYP'} poster`, placeholder('P', 'Project poster'));
  $('#fypInfo').innerHTML = `
    <h3 class="reveal">${esc(F.title || 'Project title — to be announced')}</h3>
    <section class="reveal"><h4>Description</h4>${tba(F.description, 'The project description will be published here.')}</section>
    <section class="reveal"><h4>Concept</h4>${tba(F.concept, 'The concept and creative direction will be published here.')}</section>
    <section class="reveal"><h4>Target audience</h4>${tba(F.audience, 'To be announced.')}</section>`;
  $('#shots').innerHTML = F.screenshots.map((src, i) => src
    ? `<button type="button" data-shot="${i}" aria-label="Enlarge screenshot ${i + 1}">${picture(src, `Interface screenshot ${i + 1}`, '')}</button>`
    : `<div>${placeholder(i + 1, 'Screenshot')}</div>`).join('');
  $('#shots').addEventListener('click', e => {
    const b = e.target.closest('[data-shot]');
    if (!b) return;
    $$('.modal__bar [data-step]').forEach(x => x.hidden = true);
    openModal(`<h2 id="modalTitle">Interface screenshot ${+b.dataset.shot + 1}</h2><div class="modal__media">${picture(F.screenshots[b.dataset.shot], 'Interface screenshot', '')}</div>`);
  });
  $('#bts').innerHTML = F.video ? video(F.video, 'App walkthrough') : placeholder('▷', 'Video coming soon');
  $('#timeline').innerHTML = F.progress.map(p =>
    `<li class="${esc(p.status)}">${esc(p.stage)}<small>${esc(p.note || { done: 'Completed', current: 'In progress', upcoming: 'To be updated' }[p.status] || '')}</small></li>`).join('');

  const days = Math.ceil((new Date('2027-01-06T00:00:00+08:00') - Date.now()) / 864e5);
  $('#countdown').textContent = days > 0 ? `${days} day${days > 1 ? 's' : ''} to go`
    : Date.now() < new Date('2027-01-08T00:00:00+08:00') ? 'Happening now' : 'Concluded';

  /* ---------- contact ---------- */
  const C = S.contact;
  const safeUrl = u => /^https?:\/\//i.test(u) ? u : '';
  const phone = String(C.whatsapp || '').replace(/\D/g, '');
  const wa = phone ? `https://wa.me/${phone.replace(/^0/, '60')}` : '';
  const handle = u => '@' + u.replace(/\/+$/, '').split('/').pop().replace(/^@/, '');
  const pretty = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  $('#links').innerHTML = [
    ['Email', C.email ? `mailto:${C.email}` : '', C.email],
    ['WhatsApp', wa, phone.replace(/^(\d{3})(\d{3})(\d+)$/, '$1-$2 $3')],
    ['Instagram', safeUrl(C.instagram), C.instagram && handle(C.instagram)],
    ['TikTok', safeUrl(C.tiktok), C.tiktok && handle(C.tiktok)],
    ['Behance', safeUrl(C.behance), C.behance && pretty(C.behance)],
    ['LinkedIn', safeUrl(C.linkedin), C.linkedin && pretty(C.linkedin)]
  ].filter(([, href]) => href).map(([name, href, text]) => `
    <li class="reveal"><a href="${esc(href)}"${name === 'Email' ? '' : ' target="_blank" rel="noopener"'}>
      <span>${name}</span>
      <span>${esc(text)}</span>
      <span aria-hidden="true">↗</span>
    </a></li>`).join('');
  const contactBtn = $('#contactBtn');
  const primary = C.email ? `mailto:${C.email}` : wa || safeUrl(C.instagram);
  if (primary) {
    contactBtn.href = primary;
    if (!C.email) { contactBtn.target = '_blank'; contactBtn.rel = 'noopener'; }
  } else contactBtn.addEventListener('click', e => { e.preventDefault(); toast('Contact details will be added soon.'); });
  $('#year').textContent = new Date().getFullYear();

  /* ---------- text splitting ---------- */
  $$('[data-split]').forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', words.join(' '));
    el.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true" style="--i:${i}"><span>${esc(w)}</span></span>`).join(' ');
  });
  let n = 0;
  $$('[data-letters]').forEach(el => {
    el.innerHTML = [...el.textContent].map(c => `<span class="ch" style="--i:${n++}">${esc(c)}</span>`).join('');
  });

  /* ---------- scroll reveal ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$('.reveal,[data-split]').forEach(el => io.observe(el));

  /* ---------- navigation ---------- */
  const nav = $('#nav'), toggle = $('#navToggle');
  const setMenu = open => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('#menu a, .brand').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const links = $$('#menu a');
  const sections = links.map(a => $(a.getAttribute('href')));
  const parallax = still ? [] : $$('[data-parallax]');
  let last = 0, queued = false;
  function onScroll() {
    queued = false;
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 20);
    nav.classList.toggle('is-hidden', y > last && y > 300 && !nav.classList.contains('is-open'));
    last = y;
    let active = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.45) active = i; });
    if (innerHeight + y >= document.documentElement.scrollHeight - 4) active = sections.length - 1;
    links.forEach((a, i) => a.classList.toggle('is-active', i === active));
    if (innerWidth > 760) parallax.forEach(el => el.style.translate = `0 ${Math.min(y, innerHeight) * el.dataset.parallax}px`);
  }
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- loading animation ---------- */
  const loader = $('#loader'), count = $('#loaderCount'), bar = $('#loaderBar');
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    loader.classList.add('is-done');
    $('#home').classList.add('ready');
  };
  let seen = false;
  try { seen = sessionStorage.getItem('seen'); sessionStorage.setItem('seen', '1'); } catch { /* storage disekat */ }
  if (still || seen) {
    loader.style.display = 'none';
    setTimeout(finish, 30);
  } else {
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start) / 1100);
      count.textContent = Math.round(t * 100);
      bar.style.width = `${t * 100}%`;
      t < 1 ? requestAnimationFrame(tick) : finish();
    };
    requestAnimationFrame(tick);
    setTimeout(finish, 2000);   // sandaran jika tab di latar belakang
  }
})();
