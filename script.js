(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
  }

  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const form = document.querySelector('#contact-form');
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const interestField = form.querySelector('[name="interest"]');
    if (interestField && params.has('interest')) interestField.value = params.get('interest').slice(0, 160);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const email = String(data.get('email') || '').trim();
      const interest = String(data.get('interest') || '').trim();
      const message = String(data.get('message') || '').trim();
      const lines = [
        "Hello Robinko's Farm, I'd like to make an enquiry.",
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : '',
        interest ? `Enquiry: ${interest}` : '',
        `Message: ${message}`
      ].filter(Boolean);
      const whatsappUrl = `https://wa.me/2349125329054?text=${encodeURIComponent(lines.join('\n'))}`;
      const status = document.querySelector('#form-status');
      if (status) status.textContent = 'Opening WhatsApp with your enquiry. Review the message there and tap Send to contact the farm.';
      const opened = window.open(whatsappUrl, '_blank');
      if (opened) opened.opener = null;
      else window.location.href = whatsappUrl;
    });
  }
})();
