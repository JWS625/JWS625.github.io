const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');

if (menu) {
  menu.hidden = false;
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('expanded', open);
  }

  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && event.target !== menu) setMenu(false);
  });
  matchMedia('(max-width: 56rem)').addEventListener('change', () => setMenu(false));
}

// Match the current section even when the visitor scrolls without using a link.
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));
let current = links[0];
function markSection() {
  const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const threshold = nav.closest('header').offsetHeight + 24;
  let active = links[0];
  sections.forEach((section, i) => {
    if (atBottom || section.getBoundingClientRect().top <= threshold) active = links[i];
  });
  if (active === current) return;
  current.removeAttribute('aria-current');
  active.setAttribute('aria-current', 'location');
  current = active;
}
if (links.length) {
  markSection();
  window.addEventListener('scroll', markSection, { passive: true });
  window.addEventListener('resize', markSection);
}
document.querySelector('#year').textContent = new Date().getFullYear();
