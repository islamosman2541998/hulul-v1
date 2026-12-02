/* Hulul — interactions (no dependencies) */
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  window.addEventListener('load', () => doc.classList.add('is-loaded'));
  // fonts/images can be slow; never keep the hero hidden for long
  setTimeout(() => doc.classList.add('is-loaded'), 1200);

  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- header ---------- */
  const header = $('[data-header]');
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    const menuOpen = $('[data-mobile-menu]').classList.contains('is-open');
    header.classList.toggle('is-hidden', !menuOpen && y > 600 && y > lastY + 4);
    if (y < lastY - 4 || y < 600) header.classList.remove('is-hidden');
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu (circular reveal from the toggle) ---------- */
  const menu = $('[data-mobile-menu]');
  const toggle = $('[data-menu-toggle]');
  if (menu && toggle) {
    const setOrigin = () => {
      const r = toggle.getBoundingClientRect();
      menu.style.setProperty('--ox', `${r.left + r.width / 2}px`);
      menu.style.setProperty('--oy', `${r.top + r.height / 2}px`);
    };
    const openMenu = () => {
      setOrigin();
      menu.inert = false;
      menu.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => menu.classList.add('is-open'));
      doc.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      setTimeout(() => $('.menu-close', menu).focus({ preventScroll: true }), reduceMotion ? 0 : 350);
    };
    const closeMenu = (focusToggle = true) => {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      menu.inert = true;
      doc.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      if (focusToggle) toggle.focus({ preventScroll: true });
    };
    toggle.addEventListener('click', openMenu);
    $('[data-menu-close]', menu).addEventListener('click', () => closeMenu());
    $$('a', menu).forEach((a) => a.addEventListener('click', () => closeMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu(); });
    window.matchMedia('(min-width: 1101px)').addEventListener('change', (e) => { if (e.matches) closeMenu(false); });
  }

  /* ---------- hero video: always playing ---------- */
  const video = $('[data-hero-video]');
  if (video) {
    const mobile = window.matchMedia('(max-width: 768px)').matches;
    video.src = mobile ? video.dataset.srcMobile : video.dataset.srcDesktop;
    const tryPlay = () => video.play().catch(() => {});
    tryPlay();
    // some mobile browsers hold autoplay until the first touch
    document.addEventListener('touchstart', tryPlay, { once: true, passive: true });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) tryPlay(); });
  }

  /* ---------- project viewer ---------- */
  const lb = $('[data-lightbox]');
  if (lb) {
    const stage = $('[data-lightbox-stage]', lb);
    const titleEl = $('[data-lightbox-title]', lb);
    let opener = null;
    lb.addEventListener('close', () => {
      stage.replaceChildren();
      doc.classList.remove('menu-open');
      if (opener) opener.focus();
    });
    $('[data-lightbox-close]', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open]');
      if (!btn) return;
      opener = btn;
      const { open: type, src, title } = btn.dataset;
      let el;
      if (type === 'image') {
        el = document.createElement('img');
        el.src = src; el.alt = title;
      } else if (type === 'video') {
        el = document.createElement('video');
        el.src = src; el.controls = true; el.autoplay = true; el.playsInline = true;
      } else {
        el = document.createElement('div');
        el.className = 'lightbox__frame';
        const f = document.createElement('iframe');
        f.src = `https://www.youtube-nocookie.com/embed/${src}?autoplay=1&rel=0`;
        f.title = title;
        f.allow = 'autoplay; encrypted-media; picture-in-picture';
        f.allowFullscreen = true;
        el.append(f);
      }
      stage.replaceChildren(el);
      stage.dataset.type = type;
      titleEl.textContent = title;
      doc.classList.add('menu-open');
      lb.showModal();
    });
  }

  /* ---------- project card videos: load + play while on screen ---------- */
  const cardVideos = $$('[data-card-video]');
  if (cardVideos.length) {
    const vio = new IntersectionObserver((entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting && !v.closest('.is-out')) {
          if (!v.src) v.src = v.dataset.src;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    }, { rootMargin: '150px 0px', threshold: 0.2 });
    cardVideos.forEach((v) => vio.observe(v));
  }

  /* ---------- counters ---------- */
  const counters = $$('[data-count]');
  if (counters.length) {
    const fmt = (n) => n.toLocaleString('en-US');
    const run = (el) => {
      const target = Number(el.dataset.count);
      const { prefix = '', suffix = '' } = el.dataset;
      if (reduceMotion) { el.textContent = prefix + fmt(target) + suffix; return; }
      const start = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach((el) => {
      if (!reduceMotion) el.textContent = (el.dataset.prefix || '') + '0' + (el.dataset.suffix || '');
      io.observe(el);
    });
  }

  /* ---------- services list + stage ---------- */
  $$('[data-services]').forEach((root) => {
    const items = $$('.svc__item', root);
    const panels = $$('[data-panel]', root);
    panels.forEach((p) => { p.hidden = false; p.setAttribute('aria-hidden', String(!p.classList.contains('is-active'))); });
    const desktop = window.matchMedia('(min-width: 901px)');
    const activate = (i) => {
      items.forEach((it, j) => {
        const on = i === j;
        it.classList.toggle('is-active', on);
        $('.svc__btn', it).setAttribute('aria-expanded', String(on));
      });
      panels.forEach((p, j) => {
        p.classList.toggle('is-active', i === j);
        p.setAttribute('aria-hidden', String(i !== j));
      });
    };
    items.forEach((it, i) => {
      const btn = $('.svc__btn', it);
      btn.addEventListener('click', () => activate(i));
      btn.addEventListener('focus', () => { if (desktop.matches) activate(i); });
      it.addEventListener('mouseenter', () => { if (desktop.matches) activate(i); });
    });
  });

  /* ---------- work filters ---------- */
  $$('[data-filters]').forEach((bar) => {
    const section = bar.closest('section');
    const cards = $$('.work-card', section);
    const empty = $('[data-work-empty]', section);
    bar.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-filter]');
      if (!chip) return;
      const f = chip.dataset.filter;
      $$('[data-filter]', bar).forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      let shown = 0;
      cards.forEach((card) => {
        const match = f === 'all' || card.dataset.cat === f;
        card.classList.toggle('is-out', !match);
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    });
  });

  /* ---------- testimonials slider ---------- */
  $$('[data-slider]').forEach((slider) => {
    const slides = $$('.slide', slider);
    const dots = $$('.dot', slider);
    let index = 0;
    const show = (i) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, j) => { s.hidden = j !== index; s.classList.toggle('is-active', j === index); });
      dots.forEach((d, j) => {
        d.classList.toggle('is-active', j === index);
        if (j === index) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    };
    $('[data-prev]', slider).addEventListener('click', () => show(index - 1));
    $('[data-next]', slider).addEventListener('click', () => show(index + 1));
    dots.forEach((d, j) => d.addEventListener('click', () => show(j)));
    const rtl = doc.dir === 'rtl';
    slider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(rtl ? index + 1 : index - 1);
      if (e.key === 'ArrowRight') show(rtl ? index - 1 : index + 1);
    });
  });

  /* ---------- form validation ---------- */
  const validateField = (field) => {
    const input = $('input, select, textarea', field);
    if (!input) return true;
    let ok = input.checkValidity();
    if (ok && input.type === 'email' && input.value) ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value);
    if (ok && input.type === 'tel' && input.value) ok = input.value.replace(/\D/g, '').length >= 8;
    field.classList.toggle('is-invalid', !ok);
    const err = $('.field__err', field);
    if (err) err.hidden = ok;
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  const validateGroup = (scope) => {
    const fields = $$('.field', scope).filter((f) => $('[required]', f));
    const results = fields.map(validateField);
    const firstBad = fields[results.indexOf(false)];
    if (firstBad) $('input, select, textarea', firstBad).focus();
    return !firstBad;
  };
  const markSent = (form) => {
    form.classList.add('is-sent');
    const done = $('[data-done]', form);
    done.hidden = false;
    done.focus();
  };
  $$('.field').forEach((field) => {
    const input = $('input, select, textarea', field);
    input?.addEventListener('blur', () => { if (field.classList.contains('is-invalid') || input.value) validateField(field); });
    input?.addEventListener('input', () => { if (field.classList.contains('is-invalid')) validateField(field); });
  });
  $$('[data-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateGroup(form)) return;
      // TODO: اربط النموذج بالباك إند أو خدمة البريد قبل الإطلاق
      markSent(form);
    });
  });

  // preselect service from ?service=slug
  const wanted = new URLSearchParams(location.search).get('service');
  if (wanted) {
    $$('select[name="service"]').forEach((s) => { if ($(`option[value="${wanted}"]`, s)) s.value = wanted; });
    $$(`input[name="services"][value="${wanted}"]`).forEach((c) => { c.checked = true; });
  }

  /* ---------- start-a-project stepper ---------- */
  const stepper = $('[data-stepper]');
  if (stepper) {
    const steps = $$('[data-step]', stepper);
    const navItems = $$('[data-stepper-nav] li');
    let current = 0;
    const go = (i) => {
      current = i;
      steps.forEach((s, j) => { s.hidden = j !== i; s.classList.toggle('is-current', j === i); });
      navItems.forEach((li, j) => {
        li.classList.toggle('is-current', j === i);
        li.classList.toggle('is-done', j < i);
        if (j === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      $('legend', steps[i]).scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      $('input, textarea', steps[i])?.focus({ preventScroll: true });
    };
    const servicesOk = () => {
      const ok = $$('input[name="services"]:checked', stepper).length > 0;
      $('[data-services-err]', stepper).hidden = ok;
      return ok;
    };
    stepper.addEventListener('click', (e) => {
      if (e.target.closest('[data-next-step]')) {
        const valid = current === 1 ? servicesOk() : validateGroup(steps[current]);
        if (valid) go(current + 1);
      }
      if (e.target.closest('[data-prev-step]')) go(current - 1);
    });
    stepper.addEventListener('change', (e) => { if (e.target.name === 'services') servicesOk(); });
    stepper.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateGroup(steps[current])) return;
      navItems.forEach((li) => { li.classList.remove('is-current'); li.classList.add('is-done'); li.removeAttribute('aria-current'); });
      markSent(stepper);
    });
  }

  /* ---------- WhatsApp country chooser ---------- */
  const wa = $('[data-wa]');
  if (wa) {
    const btn = $('[data-wa-toggle]', wa);
    const list = $('.wa__menu', wa);
    const setOpen = (open) => { list.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => {
      const open = list.hidden;
      setOpen(open);
      if (open) $('a', list).focus();
    });
    document.addEventListener('click', (e) => { if (!wa.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !list.hidden) { setOpen(false); btn.focus(); } });
  }

  /* ---------- follower ring ---------- */
  const ring = $('[data-cursor]');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (ring && finePointer && !reduceMotion) {
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0;
    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    document.addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY;
      ring.classList.add('is-on');
      ring.classList.toggle('is-hover', !!e.target.closest('a, button, label, [data-filter]'));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener('pointerleave', () => ring.classList.remove('is-on'));
  }
})();
