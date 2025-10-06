(function() {
  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

  // Mobile nav toggle
  const toggleBtn = $('.nav-toggle');
  const menu = $('#primary-menu');
  if (toggleBtn && menu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
    // Close on link click (mobile)
    $$('#primary-menu a').forEach(a => a.addEventListener('click', () => {
      if (menu.classList.contains('open')) {
        menu.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    }));
  }

  // Smooth scroll
  $$('#primary-menu a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      const el = id ? document.querySelector(id) : null;
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Footer year
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

  // Booking form handling
  const form = $('#booking-form');
  const emailLink = $('#email-link');
  const businessWhatsApp = window.BALI_GLOW_WHATSAPP || '';
  const businessEmail = window.BALI_GLOW_EMAIL || '';

  function buildMessage(data) {
    const lines = [
      'Halo Bali Glow Salon, saya ingin melakukan reservasi:',
      `• Nama: ${data.name}`,
      `• Kontak: ${data.contact}`,
      `• Layanan: ${data.service}`,
      `• Tanggal: ${data.date}`,
      `• Waktu: ${data.time}`,
      data.notes ? `• Catatan: ${data.notes}` : undefined
    ].filter(Boolean);
    return lines.join('\n');
  }

  function toWhatsAppURL(phone, text) {
    const num = phone.replace(/[^\d]/g, '');
    const url = `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
    return url;
  }

  function toEmailURL(email, subject, body) {
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const msg = buildMessage(data);
      if (businessWhatsApp) {
        window.open(toWhatsAppURL(businessWhatsApp, msg), '_blank');
      } else {
        alert('Nomor WhatsApp bisnis belum dikonfigurasi.');
      }
    });
  }

  if (emailLink) {
    emailLink.addEventListener('click', (e) => {
      e.preventDefault();
      const data = form ? Object.fromEntries(new FormData(form).entries()) : {};
      const msg = buildMessage(data);
      if (businessEmail) {
        window.location.href = toEmailURL(businessEmail, 'Reservasi Bali Glow Salon', msg);
      } else {
        alert('Email bisnis belum dikonfigurasi.');
      }
    });
  }
})();


