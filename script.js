// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.style.borderBottomColor = window.scrollY > 50
    ? 'rgba(201,168,76,0.3)'
    : 'rgba(201,168,76,0.15)';
});

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const btnNav = document.querySelector('.btn-nav');

toggle.addEventListener('click', () => {
  const isOpen = navLinks.style.display === 'flex';
  navLinks.style.cssText = isOpen
    ? ''
    : 'display:flex;flex-direction:column;position:absolute;top:100%;left:0;right:0;background:rgba(15,15,15,0.98);padding:24px 40px;gap:20px;border-bottom:1px solid rgba(201,168,76,0.2);';
  if (btnNav) btnNav.style.display = isOpen ? 'none' : 'inline-block';
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.style.cssText = '';
  });
});

// Set min date for booking to today
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
  dateInput.value = today;
}

// Booking form handler
function handleBooking(e) {
  e.preventDefault();
  const form = e.target;
  const success = document.getElementById('booking-success');
  form.style.display = 'none';
  success.style.display = 'block';
  success.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .team-card, .gallery-item, .stat').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

document.querySelectorAll('.service-card.visible, .team-card.visible, .gallery-item.visible, .stat.visible').forEach(el => {
  el.style.opacity = '1';
  el.style.transform = 'translateY(0)';
});

// Use MutationObserver to apply visible styles
const styleObserver = new MutationObserver((mutations) => {
  mutations.forEach(m => {
    if (m.type === 'attributes' && m.attributeName === 'class') {
      const el = m.target;
      if (el.classList.contains('visible')) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    }
  });
});

document.querySelectorAll('.service-card, .team-card, .gallery-item, .stat').forEach(el => {
  styleObserver.observe(el, { attributes: true });
});
