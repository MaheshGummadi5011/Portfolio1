// Portfolio interactions: theme toggle, smooth scroll, mobile nav, reveal animations, basic form handling

(function () {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const yearEl = document.getElementById('year');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  // Persisted theme
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme) {
    htmlEl.setAttribute('data-theme', storedTheme);
    updateThemeIcon(storedTheme);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = prefersDark ? 'dark' : 'light';
    htmlEl.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
  }

  // Theme toggle
  themeToggle?.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    const span = themeToggle?.querySelector('.icon');
    if (!span) return;
    span.textContent = theme === 'dark' ? '🌙' : '☀️';
  }

  // Mobile nav toggle
  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    if (window.innerWidth <= 720) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }));

  // Smooth scroll enhancement (native smooth via CSS, but ensure offset for sticky header)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const yOffset = -10;
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  // IntersectionObserver reveal animations
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));

  // Footer year
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Basic form handling (client-side only demo)
  // Formspree form handling
contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  formStatus.textContent = '';
  
  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill out all fields.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formStatus.textContent = 'Please enter a valid email address.';
    return;
  }

  try {
    formStatus.textContent = 'Sending...';
    
    // Let Formspree handle the submission
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      formStatus.textContent = 'Thanks! Your message has been sent.';
      contactForm.reset();
    } else {
      throw new Error('Submission failed');
    }
  } catch (err) {
    formStatus.textContent = 'Something went wrong. Please try again.';
    console.error('Formspree error:', err);
  }
});
})();


