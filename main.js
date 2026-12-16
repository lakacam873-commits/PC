(() => {
  const preloader = document.getElementById('preloader');
  const counter = document.getElementById('load-number');
  let progress = 0;
  const timer = setInterval(() => {
    progress = Math.min(100, progress + Math.ceil(Math.random() * 13));
    if (counter) counter.textContent = String(progress).padStart(2, '0');
    const bar = document.querySelector('.loader-track span');
    if (bar) bar.style.width = progress + '%';
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          gsap.to(preloader, { yPercent: -100, duration: .9, ease: 'power4.inOut', onComplete: () => preloader.remove() });
        } else preloader.remove();
      }, 250);
    }
  }, 75);

  // Custom cursor and magnetic elements are desktop-only.
  if (matchMedia('(pointer:fine)').matches) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.style.left = x + 'px'; dot.style.top = y + 'px'; });
    function follow() {
      rx += (x - rx) * .13; ry += (y - ry) * .13;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(follow);
    }
    follow();
    document.querySelectorAll('a,button,.project-card').forEach(el => {
      el.addEventListener('pointerenter', () => ring.classList.add('hover'));
      el.addEventListener('pointerleave', () => ring.classList.remove('hover'));
    });
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * .12}px,${dy * .12}px)`;
      });
      el.addEventListener('pointerleave', () => el.style.transform = '');
    });
  }

  // Subtle hero parallax.
  const visual = document.getElementById('hero-visual');
  if (visual && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('pointermove', e => {
      const px = (e.clientX / innerWidth - .5), py = (e.clientY / innerHeight - .5);
      visual.style.transform = `translate(${px * 13}px,${py * 13}px)`;
    });
  }

  // Mobile navigation.
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => nav.classList.toggle('open'));
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

  // Active navigation state.
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.nav-link')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
      }
    }), { threshold: .35 });
    sections.forEach(section => observer.observe(section));
  }
})();