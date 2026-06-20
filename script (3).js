document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js-ready');

  /* Sticky navbar */
  const navbar = document.getElementById('navbar');
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* Mobile menu */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  /* Reveal on scroll */
  document.querySelectorAll('.hero-copy, .hero-stats, .section-head, .class-row, .trainer-card, .price-card, .contact-info, .contact-form')
    .forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* Contact form (demo) */
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitText = document.getElementById('submitText');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitText.textContent = 'Sending...';
    setTimeout(() => {
      submitText.textContent = 'Request free class';
      formStatus.textContent = "Thanks — we'll be in touch to book your first class.";
      formStatus.classList.add('success');
      form.reset();
    }, 800);
  });
});
