 // Sticky header
  const hdr = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    hdr.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Mobile menu
  function toggleMenu() {
    document.getElementById('main-nav').classList.toggle('open');
  }
  document.querySelectorAll('nav a').forEach(a => {
    a.addEventListener('click', () => document.getElementById('main-nav').classList.remove('open'));
  });

  // Fade-up on scroll
  const fadeEls = document.querySelectorAll('.fade-up');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  fadeEls.forEach(el => io.observe(el));

  // Trigger hero elements immediately
  document.querySelectorAll('#home .fade-up').forEach(el => el.classList.add('visible'));