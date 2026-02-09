// Scroll-based fade-in animations
document.addEventListener('DOMContentLoaded', () => {
  // Add fade-in class to animatable elements
  const selectors = [
    '.core-text',
    '.core-visual',
    '.principle',
    '.layer',
    '.practice-card',
    '.closing-content'
  ];

  selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('fade-in');
    });
  });

  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Smooth active nav highlighting
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav ul a');

  const highlightNav = () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === '#' + current) {
        link.style.color = '#e0e0e8';
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();
});
