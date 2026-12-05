(() => {
  'use strict';

  const items = [...document.querySelectorAll('[data-portfolio-category]')];
  const moreButton = document.getElementById('portfolioMore');
  const results = document.getElementById('portfolioResults');
  let category = 'all';
  let expanded = false;
  const previewLimit = 9;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function renderProjects() {
    const matching = items.filter(item => category === 'all' || item.dataset.portfolioCategory.split(' ').includes(category));
    const limit = category === 'all' && !expanded ? previewLimit : matching.length;
    const visible = new Set(matching.slice(0, limit));
    items.forEach(item => {
      item.style.display = '';
      item.hidden = !visible.has(item);
    });
    moreButton.hidden = category !== 'all' || matching.length <= previewLimit;
    moreButton.setAttribute('aria-expanded', String(expanded));
    const english = document.documentElement.lang === 'en';
    moreButton.innerHTML = (expanded
      ? (english ? 'Show fewer projects' : 'Ver menos proyectos')
      : (english ? 'View all projects' : 'Ver todos los proyectos'))
      + '<i class="bi bi-arrow-' + (expanded ? 'up' : 'down') + ' ms-2" aria-hidden="true"></i>';
    results.textContent = english
      ? visible.size + ' of ' + matching.length + ' projects'
      : visible.size + ' de ' + matching.length + ' proyectos';
  }

  window.portfolioDesign = {
    filter(nextCategory, button) {
      category = nextCategory;
      expanded = false;
      document.querySelectorAll('.portfolio-filter-btn').forEach(filter => {
        filter.classList.toggle('active', filter === button);
        filter.setAttribute('aria-pressed', String(filter === button));
      });
      renderProjects();
    }
  };

  moreButton.addEventListener('click', () => {
    expanded = !expanded;
    renderProjects();
    if (!expanded) document.getElementById('portfolio').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });
  document.querySelectorAll('.portfolio-filter-btn, .skills-filter-btn').forEach(button => {
    button.setAttribute('aria-pressed', String(button.classList.contains('active')));
  });
  document.querySelectorAll('.skills-filter-btn').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.skills-filter-btn').forEach(filter => {
        filter.setAttribute('aria-pressed', String(filter === button));
      });
    });
  });

  // Animation changes neither layout nor visibility if scripting is interrupted.
  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.animate(
          [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 550, easing: 'cubic-bezier(.2,.7,.2,1)' }
        );
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('.section-title, .portfolio-card, .credly-card, .experience-card, .education-card, .soft-skill-card, .contact-card-modern').forEach(element => observer.observe(element));
  }
  document.addEventListener('languagechange', renderProjects);
  renderProjects();
})();
