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
  contactForm.addEventListener('submit', async (event) => {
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

    const formData = new FormData(contactForm);

    try {
      const response = await fetch('contact.php', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        contactForm.reset();
      }

      const statusMessage = document.createElement('p');
      statusMessage.textContent = result.message;
      statusMessage.style.marginTop = '1rem';
      statusMessage.style.fontWeight = '700';
      statusMessage.style.color = result.success ? '#ffd27a' : '#ff6b6b';

      const existingMessage = contactForm.querySelector('.form-status');
      if (existingMessage) {
        existingMessage.remove();
      }

      statusMessage.className = 'form-status';
      contactForm.appendChild(statusMessage);

      window.setTimeout(() => {
        statusMessage.remove();
      }, 5000);
    } catch (error) {
      alert('Something went wrong while sending your message. Please try again.');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = previousText || 'Send Message';
    }
  });
}

// js for signup page
