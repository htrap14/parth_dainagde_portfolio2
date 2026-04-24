/* ==============================
   MATRIX RAIN CANVAS
============================== */
(function initMatrix() {
  const canvas = document.getElementById('matrixCanvas');
  const ctx = canvas.getContext('2d');

  let W, H, cols, drops;

  const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF@#$%&';
  const FONT_SIZE = 14;

  function init() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols  = Math.floor(W / FONT_SIZE);
    drops = Array.from({ length: cols }, () => Math.random() * -H);
  }

  function draw() {
    ctx.fillStyle = 'rgba(2, 5, 9, 0.05)';
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < drops.length; i++) {
      const char = CHARS[Math.floor(Math.random() * CHARS.length)];

      // leading character is bright blue-green, rest fade green
      if (drops[i] < FONT_SIZE) {
        ctx.fillStyle = '#00d4ff';
        ctx.shadowColor = '#00d4ff';
        ctx.shadowBlur  = 10;
      } else {
        const alpha = Math.random() * 0.5 + 0.3;
        ctx.fillStyle = `rgba(0, 255, 136, ${alpha})`;
        ctx.shadowColor = '#00ff88';
        ctx.shadowBlur  = 4;
      }

      ctx.font = FONT_SIZE + 'px Share Tech Mono, monospace';
      ctx.fillText(char, i * FONT_SIZE, drops[i]);
      ctx.shadowBlur = 0;

      // reset drop randomly at top
      if (drops[i] > H && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i] += FONT_SIZE;
    }
  }

  init();
  window.addEventListener('resize', init);
  setInterval(draw, 40);
})();


/* ==============================
   CUSTOM CURSOR
============================== */
(function initCursor() {
  const cursor      = document.querySelector('.cursor');
  const cursorTrail = document.querySelector('.cursor-trail');
  if (!cursor || !cursorTrail) return;

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth trail
  function animateTrail() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    cursorTrail.style.left = trailX + 'px';
    cursorTrail.style.top  = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Scale cursor on hover of links / buttons
  document.querySelectorAll('a, button, .project-card, .contact-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform      = 'translate(-50%,-50%) scale(2)';
      cursorTrail.style.transform = 'translate(-50%,-50%) scale(1.5)';
      cursorTrail.style.borderColor = 'rgba(0,255,136,.5)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform      = 'translate(-50%,-50%) scale(1)';
      cursorTrail.style.transform = 'translate(-50%,-50%) scale(1)';
      cursorTrail.style.borderColor = 'rgba(0,212,255,.4)';
    });
  });
})();


/* ==============================
   NAVBAR SCROLL EFFECT
============================== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
})();


/* ==============================
   HAMBURGER / MOBILE NAV
============================== */
function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('hamburger').classList.remove('active');
}

(function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
  });

  // Close when clicking outside
  document.addEventListener('click', e => {
    if (!mobileNav.contains(e.target) && !hamburger.contains(e.target)) {
      closeMobileNav();
    }
  });
})();


/* ==============================
   TYPING ANIMATION
============================== */
(function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = [
    'Cybersecurity Enthusiast',
    'Ethical Hacking Explorer',
    'Web Developer',
    'Event Host @ CryptX',
    'B.Tech CSE Student',
    'Network Security Learner'
  ];

  let phraseIdx = 0, charIdx = 0, deleting = false;
  const TYPING_SPEED   = 80;
  const DELETING_SPEED = 40;
  const PAUSE_END      = 1600;
  const PAUSE_START    = 400;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, PAUSE_END);
        return;
      }
      setTimeout(type, TYPING_SPEED);
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(type, PAUSE_START);
        return;
      }
      setTimeout(type, DELETING_SPEED);
    }
  }

  setTimeout(type, 1200);
})();


/* ==============================
   SCROLL REVEAL
============================== */
(function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-item');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // For skill bars, animate them when visible
        const bars = entry.target.querySelectorAll('.skill-bar');
        bars.forEach(bar => {
          const w = bar.dataset.width;
          if (w) bar.style.width = w + '%';
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(t => observer.observe(t));

  // Also watch skill bars directly within sections
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-bar').forEach(bar => {
          bar.style.width = (bar.dataset.width || 0) + '%';
        });
        sectionObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('#skills').forEach(s => sectionObs.observe(s));
})();


/* ==============================
   SMOOTH SCROLL FOR NAV LINKS
============================== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ==============================
   ACTIVE NAV HIGHLIGHT
============================== */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) {
          active.style.color = '#00d4ff';
          active.style.textShadow = '0 0 10px #00d4ff';
        }
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => observer.observe(s));
})();


/* ==============================
   GLITCH RANDOM TRIGGER
============================== */
(function initGlitchRandom() {
  const el = document.querySelector('.glitch');
  if (!el) return;
  setInterval(() => {
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = '';
    // Temporarily boost the glitch effect
    el.style.textShadow = '0 0 60px rgba(0,212,255,.8)';
    setTimeout(() => {
      el.style.textShadow = '0 0 40px rgba(0,212,255,.5)';
    }, 200);
  }, 4000 + Math.random() * 3000);
})();


/* ==============================
   PARTICLE SPARKS ON CLICK
============================== */
(function initClickSparks() {
  document.addEventListener('click', e => {
    for (let i = 0; i < 8; i++) {
      createSpark(e.clientX, e.clientY);
    }
  });

  function createSpark(x, y) {
    const spark = document.createElement('div');
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 60 + 20;
    const color = Math.random() > 0.5 ? '#00d4ff' : '#00ff88';

    Object.assign(spark.style, {
      position: 'fixed',
      left: x + 'px',
      top:  y + 'px',
      width: '4px', height: '4px',
      borderRadius: '50%',
      background: color,
      boxShadow: `0 0 6px ${color}`,
      pointerEvents: 'none',
      zIndex: '9999',
      transform: 'translate(-50%,-50%)',
      transition: 'all 0.5s ease-out',
      opacity: '1'
    });

    document.body.appendChild(spark);

    requestAnimationFrame(() => {
      Object.assign(spark.style, {
        left:    (x + Math.cos(angle) * speed) + 'px',
        top:     (y + Math.sin(angle) * speed) + 'px',
        opacity: '0',
        transform: 'translate(-50%,-50%) scale(0)'
      });
    });

    setTimeout(() => spark.remove(), 500);
  }
})();


/* ==============================
   SCANLINE EFFECT ON HERO
============================== */
(function initScanline() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const line = document.createElement('div');
  Object.assign(line.style, {
    position: 'absolute',
    left: '0', top: '0', right: '0',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.4), transparent)',
    pointerEvents: 'none',
    zIndex: '2',
    animation: 'scanline 6s linear infinite'
  });

  // inject keyframes if not already in stylesheet
  if (!document.getElementById('scanline-style')) {
    const style = document.createElement('style');
    style.id = 'scanline-style';
    style.textContent = `
      @keyframes scanline {
        0%   { top: 0; opacity: 0.8; }
        50%  { opacity: 0.3; }
        100% { top: 100%; opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  hero.style.overflow = 'hidden';
  hero.appendChild(line);
})();


/* ==============================
   CONSOLE EASTER EGG
============================== */
(function consoleEasterEgg() {
  const styles = [
    'color: #00d4ff; font-size: 16px; font-weight: bold; font-family: monospace;',
    'color: #00ff88; font-size: 11px; font-family: monospace;',
    'color: #c8d8e4; font-size: 11px; font-family: monospace;'
  ];
  console.log('%c██████╗ ██████╗ ', styles[0]);
  console.log('%c> Portfolio of Parth Daingade', styles[1]);
  console.log('%c> B.Tech CSE | CryptX Security Club | RIT', styles[2]);
  console.log('%c> parthdaingade@gmail.com', styles[2]);
  console.log('%c> You found the console! Respect. 🔐', styles[1]);
})();
