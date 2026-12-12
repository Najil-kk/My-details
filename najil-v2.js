(() => {
  'use strict';
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Theme toggle (dark is default) */
  const root = document.documentElement, tbtn = document.getElementById('themeBtn');
  const icon = () => tbtn.innerHTML = root.classList.contains('dark') ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  icon();
  tbtn.addEventListener('click', () => {
    root.classList.toggle('dark'); icon();
    try { localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light'); } catch (e) {}
  });

  /* Mobile menu */
  const menu = document.getElementById('mobileMenu');
  document.getElementById('menuBtn').addEventListener('click', () => menu.classList.toggle('hidden'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.add('hidden')));

  /* Reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); }), { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* Scroll progress bar */
  const bar = document.getElementById('progress');
  const onScroll = () => { const h = root; bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%'; };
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

  /* Every character's eyes (.look) follow the cursor */
  const looks = [...document.querySelectorAll('.look')];
  let mx = 0, my = 0, busy = false;
  const track = () => {
    busy = false;
    looks.forEach(n => {
      const b = n.getBoundingClientRect();
      const a = Math.atan2(my - (b.top + b.height / 2), mx - (b.left + b.width / 2));
      const d = +n.dataset.r || 2.5;
      n.style.transform = `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px)`;
    });
  };
  addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; if (!busy) { busy = true; requestAnimationFrame(track); } });

  /* Click a character: it reacts */
  document.querySelectorAll('.char').forEach(ch => ch.addEventListener('click', () => {
    ch.classList.remove('wow'); void ch.offsetWidth; ch.classList.add('wow');
    say('Wow! 🎉'); setTimeout(() => { if (current) say(says[current]); }, 1600);
  }));

  /* Mascot speech follows the section on screen */
  const says = {
    hero: "Hi! I'm Byte, Najil's bot 👋", about: 'Hardware + DevOps = 💪',
    devops: 'Docker, Linux, CI/CD 🐳', services: 'PC not working? Ask Najil 🔧',
    experience: 'Learning every day 🚀', projects: 'Fingerprint + OTP = secure 🔐',
    contact: 'Say hi on WhatsApp 💬'
  };
  let current = 'hero';
  const bubble = document.getElementById('bubble');
  function say(t) { if (bubble.textContent !== t) { bubble.textContent = t; bubble.style.animation = 'none'; void bubble.offsetHeight; bubble.style.animation = ''; } }
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    current = e.target.id; say(says[current]);
    document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + current));
  }), { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(says).forEach(id => spy.observe(document.getElementById(id)));
})();
