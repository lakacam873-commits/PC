/* GSAP motion system with graceful fallback. */
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsapReady = window.gsap && window.ScrollTrigger && !reduceMotion;
  if (gsapReady) {
    gsap.registerPlugin(ScrollTrigger);
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.from('.hero .eyebrow', { y: 18, opacity: 0, duration: .7 })
      .from('.hero-title', { y: 45, opacity: 0, duration: 1 }, '-=.35')
      .from('.hero-description, .hero-actions, .hero-meta', { y: 20, opacity: 0, stagger: .15, duration: .7 }, '-=.5')
      .from('.hero-visual', { scale: .8, opacity: 0, duration: 1.2 }, '-=1');
    gsap.to('.core', { rotateY: 14, rotateX: -10, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.orbit-one', { rotation: 335, duration: 30, repeat: -1, ease: 'none' });
    gsap.utils.toArray('.section:not(.hero) .reveal').forEach(el => {
      gsap.fromTo(el, { y: 35, opacity: 0 }, {
        y: 0, opacity: 1, duration: .85, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
    gsap.utils.toArray('.project-card').forEach((card, i) => {
      gsap.from(card, { y: 55, opacity: 0, duration: .9, delay: i * .08,
        scrollTrigger: { trigger: card, start: 'top 88%', once: true } });
    });
    gsap.utils.toArray('.skill-item').forEach((item, i) => {
      gsap.from(item, { x: 35, opacity: 0, duration: .6, delay: i * .08,
        scrollTrigger: { trigger: item, start: 'top 92%', once: true } });
    });
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }
})();