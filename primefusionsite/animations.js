const animatedItems = document.querySelectorAll('[data-animate]');

animatedItems.forEach(el => {
  el.classList.add(
    'opacity-0',
    'translate-y-10',
    'transition-all',
    'duration-700',
    'ease-out'
  );
});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-10');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

animatedItems.forEach(el => observer.observe(el));
