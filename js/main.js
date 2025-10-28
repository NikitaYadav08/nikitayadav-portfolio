/* main.js - interactions: menu toggle, smooth scroll, contact form demo, progress animation */
(function () {
  const menuBtn = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle sidebar on small screens
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      if (sidebar.style.display === 'block') {
        sidebar.style.display = '';
      } else {
        sidebar.style.display = 'block';
      }
    });
  }

  // Smooth scroll & active link detection
  function setActiveLink() {
    let fromTop = window.scrollY + 120;
    document.querySelectorAll('section').forEach(section => {
      if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
        const id = section.getAttribute('id');
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      }
    });
  }

  navLinks.forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      window.scrollTo({ top: el.offsetTop - 20, behavior: 'smooth' });
      if (window.innerWidth <= 980) sidebar.style.display = '';
    });
  });

  window.addEventListener('scroll', setActiveLink);
  window.addEventListener('load', setActiveLink);

  // Contact form demo (no backend). Replace with EmailJS/Formspree if needed.
  const contactForm = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');
  const formMsg = document.getElementById('formMsg');
  if (contactForm) {
    sendBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!name || !email || !message) {
        formMsg.textContent = 'Please complete all fields.';
        formMsg.style.color = '#ffb4a2';
        return;
      }
      formMsg.style.color = '';
      formMsg.textContent = 'Message sent (demo) — thank you!';
      contactForm.reset();
      setTimeout(() => formMsg.textContent = '', 4000);
    });
  }

  // Animate progress bars on load
  window.addEventListener('load', () => {
    document.querySelectorAll('.progress span').forEach(span => {
      const w = span.style.width;
      span.style.width = '0%';
      setTimeout(() => { span.style.width = w; }, 120);
    });
  });

})();
