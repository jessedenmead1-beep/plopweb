// Smooth section reveals as the page scrolls.
const revealTargets = document.querySelectorAll('.content-section, .game-card, .project-row');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealTargets.forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});
