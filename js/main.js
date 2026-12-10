/* ============================================================
   main.js — Pau Costa Vendrell
   JavaScript compartit per a totes les pàgines del projecte:
   1. Menú mòbil (botó hamburguesa)
   2. Animació d'aparició en fer scroll (.reveal)
   3. Missatge de confirmació del formulari de contacte
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initReveal();
  initContactForm();
});

/* ── 1. MENÚ MÒBIL ── */
function initMobileMenu() {
  const hamBtn = document.getElementById('hamBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (!hamBtn || !mobileNav) return;

  // Obre o tanca el menú i actualitza els atributs d'accessibilitat
  function setMenu(open) {
    mobileNav.classList.toggle('open', open);
    hamBtn.classList.toggle('active', open);
    hamBtn.setAttribute('aria-expanded', String(open));
    hamBtn.setAttribute('aria-label', open ? 'Tancar menú' : 'Obrir menú');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamBtn.addEventListener('click', () => {
    setMenu(!mobileNav.classList.contains('open'));
  });

  // Tanca el menú en clicar un enllaç o el fons
  mobileNav.addEventListener('click', (e) => {
    if (e.target === mobileNav || e.target.tagName === 'A') setMenu(false);
  });

  // Tanca el menú amb la tecla Escape (navegació amb teclat)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      setMenu(false);
      hamBtn.focus();
    }
  });
}

/* ── 2. APARICIÓ EN FER SCROLL ── */
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  // Si el navegador no suporta IntersectionObserver, es mostra tot directament
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
}

/* ── 3. FORMULARI DE CONTACTE ──
   La validació la fa el navegador amb els atributs HTML5.
   L'esdeveniment submit només arriba aquí si totes les dades són vàlides. */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // formulari demostratiu: no s'envia a cap servidor
    form.reset();
    if (success) {
      success.hidden = false;
      success.focus();
    }
  });

  // Amaga el missatge de confirmació quan l'usuari torna a escriure
  form.addEventListener('input', () => {
    if (success) success.hidden = true;
  });
}
