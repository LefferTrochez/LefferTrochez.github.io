(() => {
  'use strict';

  document.querySelectorAll('img[data-online-icon]').forEach(icon => {
    const online = new Image();
    online.referrerPolicy = 'no-referrer';
    online.onload = () => { icon.src = online.src; };
    online.src = icon.dataset.onlineIcon;
  });

  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.navlinks');

  menu.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(opened));
  });

  nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    })
  );

  document.querySelectorAll('.lang a').forEach(a =>
    a.addEventListener('click', () => {
      if (location.hash && /^#[a-z-]+$/.test(location.hash))
        a.href = a.href.split('#')[0] + location.hash;
    })
  );

  const navItems = [...nav.querySelectorAll('a[href^="#"]')];

  const sections = navItems.map(a => ({
    a,
    section: document.getElementById(a.hash.slice(1))
  })).filter(x => x.section);

  const currentLabel = document.querySelector('.nav-current');
  const backTop = document.querySelector('.back-top');
  const header = document.querySelector('.site-header');

  let framePending = false;

  function syncNavigation() {
    framePending = false;

    const headerHeight = header.getBoundingClientRect().height;

    if (!nav.classList.contains('open')) {
      document.documentElement.style.scrollPaddingTop =
        (headerHeight + 20) + 'px';
    }

    const offset = Math.max(
      headerHeight + 55,
      parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop
      ) + 35 || 0
    );

    let active = sections[0];

    sections.forEach(item => {
      if (item.section.getBoundingClientRect().top <= offset)
        active = item;
    });

    // The final section may be shorter than the viewport.
    if (
      window.scrollY > 0 &&
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 8
    ) {
      active = sections[sections.length - 1];
    }

    sections.forEach(({a}) => {
      if (a === active.a)
        a.setAttribute('aria-current', 'location');
      else
        a.removeAttribute('aria-current');
    });

    currentLabel.textContent = active.a.textContent;
    backTop.hidden = window.scrollY < 450;
  }

  function requestSync() {
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(syncNavigation);
    }
  }

  window.addEventListener('scroll', requestSync, {passive: true});
  window.addEventListener('resize', requestSync);
  window.addEventListener('load', requestSync);
  window.addEventListener('hashchange', requestSync);

  syncNavigation();

  // Preserve the currently visible section when switching language.
  document.querySelectorAll('.lang a').forEach(a =>
    a.addEventListener('click', () => {
      const active = nav.querySelector('[aria-current="location"]');

      if (active)
        a.href = a.href.split('#')[0] + active.hash;
    })
  );

  // Media gallery
  const data = JSON.parse(
    document.getElementById('gallery-data').textContent
  );

  const dialog = document.querySelector('.media-dialog');
  const stage = dialog.querySelector('.media-stage');
  const title = dialog.querySelector('h2');
  const counter = dialog.querySelector('.dialog-counter');

  let group = '';
  let index = 0;
  let opener = null;

  function show() {
    stage.replaceChildren();

    const items = data[group].items;
    const item = items[index];

    const el = document.createElement(
      item.type === 'video' ? 'video' : 'img'
    );

    if (item.type === 'video') {
      el.controls = true;
      el.playsInline = true;
      el.muted = true;
      el.preload = 'metadata';
      el.poster = item.poster;
      el.setAttribute('aria-label', data[group].title);
    } else {
      el.alt = data[group].title + ' — ' + (index + 1);
    }

    el.src = item.src;
    stage.append(el);

    title.textContent = data[group].title;
    counter.textContent = (index + 1) + ' / ' + items.length;

    dialog.querySelector('[data-prev]').disabled =
      items.length < 2;

    dialog.querySelector('[data-next]').disabled =
      items.length < 2;
  }

  function open(g, i, trigger) {
    if (!data[g]) return;

    group = g;
    index = Math.max(0, Math.min(i, data[g].items.length - 1));
    opener = trigger;

    show();

    if (!dialog.open)
      dialog.showModal();

    document.body.classList.add('no-scroll');
    dialog.querySelector('.dialog-close').focus();
  }

  function move(delta) {
    if (!group) return;

    const n = data[group].items.length;
    index = (index + delta + n) % n;

    show();
  }

  document.querySelectorAll('[data-gallery]').forEach(b =>
    b.addEventListener('click', () =>
      open(
        b.dataset.gallery,
        Number(b.dataset.index || 0),
        b
      )
    )
  );

  dialog.querySelector('.dialog-close')
    .addEventListener('click', () => dialog.close());

  dialog.querySelector('[data-prev]')
    .addEventListener('click', () => move(-1));

  dialog.querySelector('[data-next]')
    .addEventListener('click', () => move(1));

  dialog.addEventListener('close', () => {
    stage.replaceChildren();
    document.body.classList.remove('no-scroll');

    if (opener)
      opener.focus();
  });

  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();

      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      ) {
        dialog.close();
      }
    }
  });

  dialog.addEventListener('keydown', e => {
    if (e.target.tagName === 'VIDEO') return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      move(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      move(-1);
    }
  });

  // Gallery filters
  const filters = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.gallery-card');

  filters.forEach(btn =>
    btn.addEventListener('click', () => {
      filters.forEach(b =>
        b.setAttribute('aria-pressed', String(b === btn))
      );

      cards.forEach(card => {
        card.hidden =
          btn.dataset.filter !== 'all' &&
          card.dataset.category !== btn.dataset.filter;
      });
    })
  );

})();


// ==================================================
// Cloudflare Web Analytics
// ==================================================

(() => {
  'use strict';

  // Enable analytics only on the published website.
  if (location.hostname !== 'leffertrochez.github.io') return;

  // Prevent duplicate analytics scripts.
  if (
    document.querySelector(
      'script[data-cf-beacon], script[src^="https://static.cloudflareinsights.com/beacon.min.js"]'
    )
  ) return;

  const beacon = document.createElement('script');

  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';

  beacon.setAttribute(
    'data-cf-beacon',
    JSON.stringify({
      token: 'd670f559cd1c4f04bc0272b0e3267a16'
    })
  );

  document.body.appendChild(beacon);

})();
