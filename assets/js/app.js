/* ============================================================
   MD Solutions — Lógica del sitio (todas las páginas)
   Aparición al hacer scroll, titular rotatorio, tarjetas apiladas,
   acordeón, filtro de proyectos y formulario de contacto.
   Cada bloque se activa solo si sus elementos existen en la página.
============================================================ */

(() => {
  const isEnglish = document.documentElement.lang === 'en';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Aparición al hacer scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- Titular rotatorio del hero ---------- */
  const rotator = document.getElementById('hero-rotator');

  if (rotator && !reduceMotion) {
    const words = [...rotator.querySelectorAll('.rotator__word')];
    let index = 0;

    setInterval(() => {
      const current = words[index];
      index = (index + 1) % words.length;
      const next = words[index];

      current.classList.remove('is-active');
      current.classList.add('is-exit');
      next.classList.add('is-active');
      setTimeout(() => current.classList.remove('is-exit'), 750);
    }, 2800);
  }

  /* ---------- Tarjetas apiladas: la de atrás se encoge al taparse ---------- */
  const stackCards = [...document.querySelectorAll('.stack-card')];

  if (stackCards.length > 1 && !reduceMotion) {
    let ticking = false;

    const updateStack = () => {
      ticking = false;
      stackCards.forEach((card, i) => {
        const next = stackCards[i + 1];
        if (!next) return;
        const sticky = getComputedStyle(card).position === 'sticky';
        const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
        const covered = sticky ? Math.min(Math.max(1 - gap / card.offsetHeight, 0), 1) : 0;
        card.style.transform = covered > 0 ? `scale(${1 - covered * 0.05})` : '';
      });
    };

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateStack);
    }, { passive: true });
    updateStack();
  }

  /* ---------- Línea de tiempo horizontal ----------
     La línea se dibuja al entrar en pantalla y avanza al navegar
     (flechas, arrastre, teclado o deslizando con el dedo). */
  const htl = document.getElementById('timeline');

  if (htl) {
    const scroller = htl.querySelector('.htl__scroller');
    const inner = htl.querySelector('.htl__inner');
    const items = [...inner.querySelectorAll('.htl__item')];
    const buttons = [...htl.querySelectorAll('.htl__btn')];
    let queued = false;

    const draw = () => {
      queued = false;
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      const atStart = scroller.scrollLeft <= 2;
      const atEnd = scroller.scrollLeft >= maxScroll - 2;

      scroller.classList.toggle('is-start', atStart);
      scroller.classList.toggle('is-end', atEnd);
      buttons.forEach((btn) => { btn.disabled = btn.dataset.dir === '-1' ? atStart : atEnd; });

      if (reduceMotion) return;
      const rect = scroller.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 cuando la línea entra por abajo, 1 cuando ya está bien a la vista
      const progress = Math.min(Math.max((vh * 0.95 - rect.top) / (vh * 0.5), 0), 1);
      const fill = atEnd && progress === 1
        ? inner.scrollWidth
        : Math.min(scroller.scrollLeft + progress * scroller.clientWidth * 0.94, inner.scrollWidth);

      inner.style.setProperty('--fill', `${fill}px`);
      items.forEach((item) => item.classList.toggle('is-on', progress > 0 && fill >= item.offsetLeft + 8));
    };

    const queueDraw = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(draw);
    };

    window.addEventListener('scroll', queueDraw, { passive: true });
    window.addEventListener('resize', queueDraw);
    scroller.addEventListener('scroll', queueDraw, { passive: true });

    // Flechas: avanzan dos hitos por clic
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const step = (items[1].offsetLeft - items[0].offsetLeft) * 2;
        scroller.scrollBy({ left: Number(btn.dataset.dir) * step, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });

    // Arrastre con el mouse
    let dragX = null;
    let dragLeft = 0;

    scroller.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      dragX = e.clientX;
      dragLeft = scroller.scrollLeft;
      scroller.classList.add('is-dragging');
      scroller.setPointerCapture(e.pointerId);
    });
    scroller.addEventListener('pointermove', (e) => {
      if (dragX === null) return;
      scroller.scrollLeft = dragLeft - (e.clientX - dragX);
    });
    const endDrag = () => {
      dragX = null;
      scroller.classList.remove('is-dragging');
    };
    scroller.addEventListener('pointerup', endDrag);
    scroller.addEventListener('pointercancel', endDrag);

    draw();
  }

  /* ---------- Acordeón FAQ con animación de altura ---------- */
  document.querySelectorAll('.accordion__item').forEach((item) => {
    const summary = item.querySelector('summary');
    const content = item.querySelector('.accordion__content');

    summary.addEventListener('click', (e) => {
      if (reduceMotion) return;
      e.preventDefault();

      const finish = (close) => {
        if (close) item.open = false;
        content.style.height = '';
        content.style.transition = '';
      };

      if (item.open) {
        content.style.height = `${content.scrollHeight}px`;
        requestAnimationFrame(() => {
          content.style.transition = 'height .3s cubic-bezier(.22,1,.36,1)';
          content.style.height = '0px';
        });
        content.addEventListener('transitionend', () => finish(true), { once: true });
      } else {
        item.open = true;
        const targetH = content.scrollHeight;
        content.style.height = '0px';
        requestAnimationFrame(() => {
          content.style.transition = 'height .3s cubic-bezier(.22,1,.36,1)';
          content.style.height = `${targetH}px`;
        });
        content.addEventListener('transitionend', () => finish(false), { once: true });
      }
    });
  });

  /* ---------- Año dinámico del footer ---------- */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Filtro de proyectos (página proyectos) ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  const noResults = document.getElementById('no-results');

  if (filterBtns.length && projectItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'Todos';

        filterBtns.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });

        let visible = 0;
        projectItems.forEach((item) => {
          const match = filter === 'Todos' || item.dataset.category === filter;
          item.hidden = !match;
          if (match) {
            item.classList.add('is-in');
            visible++;
          }
        });

        if (noResults) noResults.hidden = visible > 0;
      });
    });
  }

  /* ---------- Formulario de contacto (página contacto) ---------- */
  const form = document.getElementById('contact-form');

  if (form) {
    // Endpoint de Formspree ya configurado para MD Solutions.
    const FORM_ENDPOINT = 'https://formspree.io/f/xykowzaj';

    const submitBtn  = document.getElementById('form-submit');
    const submitText = document.getElementById('form-submit-text');
    const successBox = document.getElementById('form-success');
    const errorBox   = document.getElementById('form-error');

    const validateField = (input) => {
      const field = input.closest('.form__field');
      const valid = input.checkValidity() && input.value.trim() !== '';
      field.classList.toggle('has-error', !valid);
      input.setAttribute('aria-invalid', String(!valid));
      return valid;
    };

    form.querySelectorAll('[required]').forEach((input) => {
      input.addEventListener('input', () => validateField(input));
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      let firstInvalid = null;
      form.querySelectorAll('[required]').forEach((input) => {
        if (!validateField(input) && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      submitBtn.disabled = true;
      submitText.textContent = isEnglish ? 'Sending…' : 'Enviando…';
      successBox.classList.remove('is-visible');
      errorBox.classList.remove('is-visible');

      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });

        if (!res.ok) throw new Error('Respuesta no válida');

        form.reset();
        successBox.classList.add('is-visible');
      } catch {
        errorBox.classList.add('is-visible');
      } finally {
        submitBtn.disabled = false;
        submitText.textContent = isEnglish ? 'Send message' : 'Enviar mensaje';
      }
    });
  }
})();
