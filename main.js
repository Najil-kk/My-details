(() => {
  'use strict';
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Lightweight pointer-based 3D tilt for the hero panel */
  const tiltCard = document.querySelector('[data-tilt]');
  if (tiltCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    tiltCard.addEventListener('pointermove', event => {
      const rect = tiltCard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      tiltCard.style.transform = `perspective(1100px) rotateX(${(0.5-y)*7}deg) rotateY(${(x-0.5)*8}deg) translateY(-3px)`;
    });
    tiltCard.addEventListener('pointerleave', () => { tiltCard.style.transform = ''; });
  }

  /* Mobile menu */
  const menu = document.getElementById('mobileMenu');
  document.getElementById('menuBtn').addEventListener('click', () => menu.classList.toggle('hidden'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.add('hidden')));

  /* Reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); }), { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* Scroll progress bar */
  const bar = document.getElementById('progress');
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Rotating role text */
  const roles = ['DevOps & Cloud Learner', 'Service Engineer', 'Hardware Specialist', 'Linux & Docker Enthusiast'];
  const el = document.getElementById('typed');
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    el.textContent = word.slice(0, c += del ? -1 : 1);
    let wait = del ? 40 : 85;
    if (!del && c === word.length) { del = true; wait = 1400; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; wait = 350; }
    setTimeout(tick, wait);
  })();

  /* Mascot: eyes follow the cursor, bubble changes per section */
  const pupils = document.querySelectorAll('#mascot .pupil');
  addEventListener('mousemove', e => {
    const m = document.getElementById('mascot').getBoundingClientRect();
    const a = Math.atan2(e.clientY - (m.top + m.height * .35), e.clientX - (m.left + m.width / 2));
    pupils.forEach(p => p.style.transform = `translate(${Math.cos(a) * 3}px,${Math.sin(a) * 3}px)`);
  });
  const says = {
    hero: "Hi! I'm Byte, Najil's bot 👋", about: 'Hardware + DevOps = 💪',
    devops: 'Docker, Linux, CI/CD 🐳', services: 'PC not working? Ask Najil 🔧',
    experience: 'Learning every day 🚀', projects: 'Fingerprint + OTP = secure 🔐',
    contact: 'Say hi on WhatsApp 💬'
  };
  const bubble = document.getElementById('bubble');
  const say = t => { if (bubble.textContent !== t) { bubble.textContent = t; bubble.style.animation = 'none'; bubble.offsetHeight; bubble.style.animation = ''; } };
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    say(says[e.target.id]);
    document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(says).forEach(id => spy.observe(document.getElementById(id)));
})();
