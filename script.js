const heroTitle = document.querySelector('#hero-title');

if (heroTitle) {
  const originalText = heroTitle.textContent;
  const hoverText = 'Welcome to Nancy\'s portfolio';

  heroTitle.addEventListener('mouseenter', () => {
    heroTitle.textContent = hoverText;
    heroTitle.style.transition = 'color .2s ease';
    heroTitle.style.color = '#7c3aed';
  });

  heroTitle.addEventListener('mouseleave', () => {
    heroTitle.textContent = originalText;
    heroTitle.style.color = '';
  });
}

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = contactForm.querySelector('#name');
    const email = contactForm.querySelector('#email');
    const message = contactForm.querySelector('#message');
    const submitButton = contactForm.querySelector('button[type="submit"]');

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      alert('Please complete every field before sending your message.');
      return;
    }

    submitButton.disabled = true;
    const previousText = submitButton.textContent;
    submitButton.textContent = 'Sending...';

    // Simulate async send
    window.setTimeout(() => {
      contactForm.reset();
      submitButton.disabled = false;
      submitButton.textContent = previousText || 'Send Message';

      const successMessage = document.createElement('p');
      successMessage.textContent = 'Thanks for contacting me — your message has been sent.';
      successMessage.style.marginTop = '1rem';
      successMessage.style.color = '#ffd27a';
      successMessage.style.fontWeight = '700';
      contactForm.appendChild(successMessage);

      window.setTimeout(() => {
        successMessage.remove();
      }, 5000);
    }, 800);
  });
}