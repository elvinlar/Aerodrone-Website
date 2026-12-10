(() => {
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);

  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.append(backToTop);

  let scrollFrame = 0;
  function updateScrollControls() {
    scrollFrame = 0;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progressPercent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.setProperty('--reading-progress', `${Math.min(progressPercent, 100)}%`);
    backToTop.classList.toggle('is-visible', window.scrollY > 420);
  }

  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollControls);
  }, { passive: true });
  window.addEventListener('resize', updateScrollControls, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  updateScrollControls();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) return;

  const revealSelector = [
    '.drone-lineup-card', '.other-sale-grid article', '.sale-detail', '.sale-inclusions',
    '.mini-drone-grid article', '.about-heading', '.vision-mission', '.goal-grid',
    '.values-heading', '.soar-grid', '.services-heading', '.home-service-card',
    '.approach', '.closing-content', '.detail-service', '.services-contact',
    '.contact-content'
  ].join(',');
  const targets = [...document.querySelectorAll(revealSelector)];
  if (!targets.length) return;

  targets.forEach((target, index) => {
    target.classList.add('scroll-reveal');
    const siblingIndex = target.parentElement
      ? [...target.parentElement.children].filter((item) => item.matches(revealSelector)).indexOf(target)
      : index;
    target.style.setProperty('--reveal-delay', `${Math.min(Math.max(siblingIndex, 0) * 90, 270)}ms`);
  });
  document.body.classList.add('has-scroll-effects');

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  targets.forEach((target) => observer.observe(target));
})();
