// ===== AresultZ Landing v2 — script.js =====

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Custom cursor ---- */
  const cursor = document.getElementById('cursor');
  if (cursor && window.matchMedia('(hover:hover)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .value-card, .plan-card, .gallery-card, .tab-btn').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
    });
  }

  /* ---- Navbar scroll state ---- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('solid', window.scrollY > 60);
    });
  }

  /* ---- Mobile menu ---- */
  const burger = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuClose = document.getElementById('menuClose');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => mobileMenu.classList.add('open'));
    menuClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));
  }

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal, .value-card, .method-step');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---- Tabs (líneas de producto / casos de uso) ---- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
        i.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---- Animated counters ---- */
  const counters = document.querySelectorAll('[data-count]');
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current;
        }, 35);
        counterIO.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterIO.observe(c));

  /* ---- Modal lead form adaptativo ---- */
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalIntro = document.getElementById('modalIntro');
  const modalSubmit = document.getElementById('modalSubmit');
  const leadForm = document.getElementById('leadForm');
  const formTypeInput = document.getElementById('formType');
  const selectedPlan = document.getElementById('selectedPlan');
  const leadContext = document.getElementById('leadContext');
  const generalFields = document.getElementById('generalFields');
  const admissionFields = document.getElementById('admissionFields');
  const cursoGeneral = document.getElementById('cursoGeneral');
  const examenPrioridad = document.getElementById('examenPrioridad');
  const serviceChoices = document.querySelectorAll('[data-form-choice]');

  function setFormMode(mode, options = {}) {
    const isAdmission = mode === 'admission';
    if (formTypeInput) formTypeInput.value = isAdmission ? 'admission' : 'general';

    serviceChoices.forEach(choice => {
      const active = choice.dataset.formChoice === (isAdmission ? 'admission' : 'general');
      choice.classList.toggle('active', active);
      choice.setAttribute('aria-pressed', String(active));
    });

    if (generalFields) {
      generalFields.hidden = isAdmission;
      generalFields.disabled = isAdmission;
    }
    if (admissionFields) {
      admissionFields.hidden = !isAdmission;
      admissionFields.disabled = !isAdmission;
    }

    if (isAdmission) {
      if (modalTitle) modalTitle.textContent = 'Asegura tu lugar hoy mismo';
      if (modalIntro) modalIntro.textContent = 'Completa tu perfil para recibir un diagnóstico de admisión y una clase muestra sin costo.';
      if (modalSubmit) modalSubmit.textContent = 'Asegurar mi admisión ahora';
      if (examenPrioridad && options.examen) examenPrioridad.value = options.examen;
    } else {
      if (modalTitle) modalTitle.textContent = 'Asegura tu preparación';
      if (modalIntro) modalIntro.textContent = 'Cuéntanos qué apoyo necesitas y te contactamos por WhatsApp.';
      if (modalSubmit) modalSubmit.textContent = 'Asegurar mi preparación';
      if (cursoGeneral && options.curso) cursoGeneral.value = options.curso;
    }
  }

  function openLeadModal(trigger) {
    if (!modalOverlay) return;

    const curso = trigger?.dataset.curso || '';

    const requestedMode = trigger?.dataset.form || (curso === 'universidad' ? 'admission' : 'general');
    const examen = trigger?.dataset.examen || (requestedMode === 'admission' ? 'universidad' : '');

    if (selectedPlan) selectedPlan.value = trigger?.dataset.plan || '';
    if (leadContext) leadContext.value = trigger?.dataset.context || '';

    setFormMode(requestedMode, {
      curso: curso || 'asesoria',
      examen
    });

    modalOverlay.classList.add('open');
    document.body.classList.add('modal-open');
    window.setTimeout(() => document.getElementById('nombre')?.focus(), 60);
  }

  function closeLeadModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  if (modalOverlay) {
    document.querySelectorAll('[data-open-modal]').forEach(btn => {
      btn.addEventListener('click', () => openLeadModal(btn));
    });

    serviceChoices.forEach(choice => {
      choice.addEventListener('click', () => {
        const nextMode = choice.dataset.formChoice;
        setFormMode(nextMode, {
          curso: cursoGeneral?.value || 'asesoria',
          examen: examenPrioridad?.value || 'universidad'
        });
      });
    });

    cursoGeneral?.addEventListener('change', () => {
      if (cursoGeneral.value === 'universidad') {
        setFormMode('admission', { examen: 'universidad' });
      }
    });

    modalClose?.addEventListener('click', closeLeadModal);
    modalOverlay.addEventListener('click', (event) => {
      if (event.target === modalOverlay) closeLeadModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modalOverlay.classList.contains('open')) closeLeadModal();
    });
  }

  if (leadForm) {
    leadForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!leadForm.reportValidity()) return;

      const formData = new FormData(leadForm);
      const params = new URLSearchParams();
      formData.forEach((value, key) => {
        if (typeof value === 'string' && value.trim()) params.append(key, value.trim());
      });

      const formType = formTypeInput?.value || 'general';
      const servicio = formType === 'admission'
        ? (examenPrioridad?.value || 'admission')
        : (cursoGeneral?.value || 'asesoria');

      params.set('servicio', servicio);
      window.location.href = `gracias.html?${params.toString()}`;
    });
  }

  /* ---- Hero particles canvas ---- */
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, particles;

    function resize() { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; }
    function initParticles() {
      particles = Array.from({ length: 55 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3
      }));
    }
    function animate() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(199,213,96,0.65)'; ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(199,213,96,${0.14 * (1 - dist / 110)})`; ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    }
    resize(); initParticles(); animate();
    window.addEventListener('resize', () => { resize(); initParticles(); });
  }

  /* ---- YouTube facade: miniatura visible; al hacer click reproduce el video en la misma página ---- */
  document.querySelectorAll('.yt-facade').forEach(facade => {
    facade.addEventListener('click', () => {
      const id = facade.dataset.yt;
      if (!id) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = 'Testimonio AresultZ';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;z-index:3;';
      facade.querySelector('.yt-play')?.remove();
      facade.appendChild(iframe);
      facade.classList.remove('yt-facade');
    });
  });

  /* ---- Reseñas reales de Google Maps ---- */
  const reviewPlaceholders = [
    { name: 'Sofía G.', text: 'Excelente escuela, profesores 100% profesionales, con experiencia, paciencia y garantizan resultados. Mi hijo ha estado con ellos preparándose para exámenes.' },
    { name: 'Carelin S.', text: 'Excelente opción para preparar a mi hija para su examen de admisión, son tan dedicados en la enseñanza, me encanta cuán pendientes están del progreso en las clases.' },
    { name: 'Romina', text: 'Gracias a esta Academia pude lograr muchas cosas. Su lenguaje es muy claro y las clases son muy favorables, me ayudaron mucho y recomiendo mucho asistir.' },
    { name: 'Carlos E.', text: 'Un excelente curso y con maestros sumamente capacitados que se comprometen con tu progreso.' },
    { name: 'Patricia A.', text: 'Recomiendo ampliamente a la Academia AresultZ por su profesionalismo y dedicación para poder apoyar a mi hijo a prepararse para su examen de admisión.' },
    { name: 'Jazmín P.', text: 'Excelentes maestros, gran apoyo en la preparación para exámenes de admisión, nos fue muy bien, muy buenos resultados.' },
    { name: 'Paloma A.', text: 'Es un curso integral. Además de adquirir conocimiento, los alumnos están acompañados y asesorados en todo momento. Los profesores son altamente capacitados.' },
    { name: 'Jenny P.', text: 'Recomiendo ampliamente a AresultZ, tiene a los mejores profesores de matemáticas, mi hijo participa en Olimpiadas de Matemáticas y ha incrementado su nivel.' },
    { name: 'Eduardo P.', text: 'Quiero agradecer profundamente por el acompañamiento en las clases y entrenamientos para la Olimpiada de Matemáticas. Los profesores Héctor, Nahim y todo su equipo, excelentes.' },
    { name: 'Bern', text: 'El profesor Héctor y la maestra Diana le dieron a mi hija muchas herramientas para estudiar y poder tener mejores resultados en sus exámenes. Tienen una gran calidad.' },
    { name: 'Susana M.', text: 'Desde el principio tuvimos una atención personalizada y muy atenta, siempre en comunicación y preocupados por la preparación de mi hija al examen de prepa.' },
    { name: 'Brian A.', text: 'Mi experiencia en el curso de excelencia académica fue realmente increíble e interesante, ya que los temas que se abordaron me dejaron muy satisfecho.' },
    { name: 'Santiago M.', text: 'Excelentes profesores y métodos de enseñanza. Me ha ayudado mucho para mis concursos de matemáticas. De verdad lo recomiendo para los que les gusten las matemáticas.' },
    { name: 'Alexander T.', text: 'Muy buenos entrenamientos, los recomiendo mucho si quieren obtener resultados buenos. En mi caso, ya llevo 1 año con ellos y a lo largo del camino he obtenido logros.' },
    { name: 'María S.', text: 'Estoy muy agradecida con las asesorías que le han brindado a mi hija, ¡les felicito!' },
  ];
  const glogoMini = "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg";

  function renderReviews(containerId, list) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const doubled = [...list, ...list];
    el.innerHTML = doubled.map(r => `
      <div class="review-card">
        <div class="stars">★★★★★</div>
        <p>"${r.text}"</p>
        <div class="who">
          <span class="name">${r.name}</span>
          <img class="glogo-mini" src="${glogoMini}" alt="Google">
        </div>
      </div>
    `).join('');
  }
  renderReviews('reviewRow1', reviewPlaceholders);
  renderReviews('reviewRow2', [...reviewPlaceholders].reverse());

});
