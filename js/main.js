// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Header border on scroll
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const revealEls = document.querySelectorAll('.section-head, .feature, .category, .brand-card, .project-list, .process li, .leader');
if ('IntersectionObserver' in window) {
  revealEls.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => io.observe(el));
}

// Quote form → pre-filled email (no backend needed)
const form = document.getElementById('quote-form');
const note = document.getElementById('form-note');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const required = [...form.querySelectorAll('[required]')];
  let ok = true;
  required.forEach((f) => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('invalid', bad);
    if (bad) ok = false;
  });
  if (!ok) {
    note.textContent = 'Please fill in your name, a valid email and your requirement.';
    note.classList.add('error');
    return;
  }
  note.classList.remove('error');
  const d = Object.fromEntries(new FormData(form));
  const subject = `Quotation request — ${d.category} — ${d.company || d.name}`;
  const body = [
    `Name: ${d.name}`,
    `Company: ${d.company}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    `Category: ${d.category}`,
    `Delivery location: ${d.location}`,
    '',
    'Requirement:',
    d.message,
  ].join('\n');
  window.location.href = `mailto:info@sentrik.co.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = 'Your email app should open with the enquiry ready. Attach your BOQ before sending.';
});

document.getElementById('year').textContent = new Date().getFullYear();
