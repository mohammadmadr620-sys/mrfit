const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }));
}

document.querySelectorAll('.faq-item').forEach(item => {
  const button = item.querySelector('.faq-button');
  const answer = item.querySelector('.faq-answer');
  button.addEventListener('click', () => {
    const open = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    answer.style.maxHeight = open ? `${answer.scrollHeight}px` : '0px';
  });
});

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: .12 })
  : null;

document.querySelectorAll('.reveal').forEach(el => {
  if (revealObserver) revealObserver.observe(el); else el.classList.add('visible');
});

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      const error = document.querySelector(`#${field.id}-error`);
      const fieldValid = field.checkValidity();
      field.setAttribute('aria-invalid', String(!fieldValid));
      if (error) error.textContent = fieldValid ? '' : (
        field.type === 'email' ? 'Enter a valid email address.' : 'This field is required.'
      );
      valid = valid && fieldValid;
    });
    if (!valid) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    const status = form.querySelector('.form-status');
    const formData = new FormData(form);
    const subject = encodeURIComponent(`MRFIT website — ${formData.get('topic')}`);
    const body = encodeURIComponent(`Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\n\n${formData.get('message')}`);
    status.textContent = 'Your email app will open with a prepared message for support@mrfit.ma.';
    status.classList.add('show');
    window.location.href = `mailto:support@mrfit.ma?subject=${subject}&body=${body}`;
    form.reset();
  });
}

document.querySelectorAll('[data-track]').forEach(el => {
  el.addEventListener('click', () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: el.dataset.track });
  });
});
