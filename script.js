/* =============================
   NAVBAR & MENU MOBILE
============================= */
const menu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

menu.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove('active');
  }
});

/* =============================
   SLIDER (images + texte)
============================= */
const slides = document.querySelectorAll('.slide');
const changingText = document.getElementById('changing-text');
const heroImage = document.getElementById('heroImage');

const phrases = [
  "Planifiez vos passages à la télévision avec simplicité et professionnalisme.",
  "Rejoignez nos émissions et partagez votre vision.",
  "Bosolo TV – L'innovation audiovisuelle en action."
];

let currentSlide = 0;

function showNextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');

  if (changingText) {
    changingText.style.opacity = 0;
    setTimeout(() => {
      changingText.textContent = phrases[currentSlide];
      changingText.style.opacity = 1;
    }, 500);
  }

  if (heroImage) {
    heroImage.classList.remove('visible');
    setTimeout(() => heroImage.classList.add('visible'), 500);
  }
}

setInterval(showNextSlide, 5000);
if (heroImage) heroImage.classList.add('visible');

/* =============================
   EFFETS SCROLL SUR LES ÉLÉMENTS
============================= */
function revealOnScroll(selector) {
  const elements = document.querySelectorAll(selector);
  const triggerBottom = window.innerHeight * 0.85;

  elements.forEach(el => {
    const rect = el.getBoundingClientRect().top;
    if (rect < triggerBottom) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', () => {
  revealOnScroll('.valeur-item');
  revealOnScroll('.card-item');
});

/* =============================
   POPUP COMPTE (INSCRIPTION / CONNEXION)
============================= */
const btnCompte = document.querySelector('.btn-compte');
const modalCompte = document.getElementById('modalCompte');
const overlay = document.querySelector('.modal-overlay');
const closeBtn = document.querySelector('.close-btn');

const formInscription = document.getElementById('formInscription');
const formConnexion = document.getElementById('formConnexion');
const switchConnexion = document.getElementById('switchToLogin');      // lien "Se connecter"
const switchInscription = document.getElementById('switchToSignup');  // lien "Créer un compte"

// Ouvrir le popup compte
if (btnCompte) {
  btnCompte.addEventListener('click', (e) => {
    e.preventDefault();
    modalCompte.classList.add('active');
    overlay.classList.add('active');

    // Par défaut, afficher le formulaire d'inscription
    formInscription.classList.add('active');
    formConnexion.classList.remove('active');
  });
}

// Fermer le popup
if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    modalCompte.classList.remove('active');
    overlay.classList.remove('active');
  });
}

if (overlay) {
  overlay.addEventListener('click', () => {
    modalCompte.classList.remove('active');
    overlay.classList.remove('active');
  });
}

// Passage entre formulaires
if (switchConnexion) {
  switchConnexion.addEventListener('click', (e) => {
    e.preventDefault();
    formInscription.classList.remove('active');
    formConnexion.classList.add('active');
  });
}

if (switchInscription) {
  switchInscription.addEventListener('click', (e) => {
    e.preventDefault();
    formConnexion.classList.remove('active');
    formInscription.classList.add('active');
  });
}

// Empêcher le rechargement (traitement via PHP)
if (formInscription) {
  formInscription.addEventListener('submit', (e) => {
    e.preventDefault();
  });
}

if (formConnexion) {
  formConnexion.addEventListener('submit', (e) => {
    e.preventDefault();
  });
}
