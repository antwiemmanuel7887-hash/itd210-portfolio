/* ============================================================
   Big Billy — shared.js
   Loaded by every page. Handles:
   1. Navbar scroll glass effect
   2. Scroll reveal (.t-reveal → .active)
   3. Counter animations ([data-count])
   4. Custom magnetic cursor (#t-cursor-dot / #t-cursor-ring)
   5. Mobile hamburger menu
   6. Smooth anchor scroll
   ============================================================ */

(function () {

  /* ── 1. NAV SCROLL ── */
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY > 60;
      nav.style.background     = scrolled ? 'rgba(10,9,5,0.92)' : '';
      nav.style.backdropFilter = scrolled ? 'blur(14px)'        : '';
      nav.style.borderColor    = scrolled ? 'rgba(212,180,120,0.15)' : 'transparent';
    }, { passive: true });
  }

  /* ── 2. SCROLL REVEAL ── */
  document.querySelectorAll('.t-reveal').forEach(el => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          el.classList.add('active');
          obs.disconnect();
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    obs.observe(el);
  });

  /* ── 3. STAT COUNTERS ── */
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const dur = 1600, start = performance.now();
          (function step(now) {
            const p    = Math.min((now - start) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(ease * target);
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target;
          })(performance.now());
          obs.disconnect();
        }
      });
    }, { threshold: 0.5 });
    obs.observe(el);
  });

  /* ── 4. CUSTOM CURSOR ── */
  const dot  = document.getElementById('t-cursor-dot');
  const ring = document.getElementById('t-cursor-ring');
  if (dot && ring) {
    if ('ontouchstart' in window) {
      dot.style.display = ring.style.display = 'none';
    } else {
      let mx = 0, my = 0, cx = 0, cy = 0;
      document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top  = my + 'px';
      });
      (function animRing() {
        cx += (mx - cx) * 0.11;
        cy += (my - cy) * 0.11;
        ring.style.left = cx + 'px';
        ring.style.top  = cy + 'px';
        requestAnimationFrame(animRing);
      })();
      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('t-ch'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('t-ch'));
      });
    }
  }

  /* ── 5. MOBILE HAMBURGER ── */
  const ham = document.getElementById('ham');
  if (ham) {
    ham.addEventListener('click', () => {
      let menu = document.getElementById('mob-nav');
      if (menu) { document.body.removeChild(menu); return; }

      menu = document.createElement('div');
      menu.id = 'mob-nav';
      Object.assign(menu.style, {
        position: 'fixed', inset: '0', background: 'rgba(10,9,5,0.97)',
        zIndex: '400', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: '2.5rem',
      });

      const pages = [
        ['index.html',       'Home'],
        ['about.html',       'About'],
        ['services.html',    'Services'],
        ['collections.html', 'Collections'],
        ['resume.html',      'Resume'],
        ['contact.html',     'Contact'],
      ];
      pages.forEach(([href, text]) => {
        const a = document.createElement('a');
        a.href = href; a.textContent = text;
        Object.assign(a.style, {
          fontFamily: "'Playfair Display', serif",
          fontSize:   '2.2rem', fontWeight: '400',
          color:      '#f0e8d8', textDecoration: 'none',
          letterSpacing: '.05em',
        });
        a.addEventListener('click', () => document.body.removeChild(menu));
        menu.appendChild(a);
      });

      const close = document.createElement('button');
      close.textContent = '✕';
      Object.assign(close.style, {
        position: 'absolute', top: '2rem', right: '2rem',
        background: 'none', border: 'none', color: '#d4b478',
        fontSize: '1.4rem', cursor: 'pointer',
      });
      close.addEventListener('click', () => document.body.removeChild(menu));
      menu.appendChild(close);
      document.body.appendChild(menu);
    });
  }

  /* ── 6. SMOOTH SCROLL for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

})();
