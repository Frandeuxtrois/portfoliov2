// js/smooth-scroll.js

// --- 1. INICIALIZACIÓN DE LENIS (SCROLL SUAVE) ---
const lenis = new Lenis({
  duration: 0.8,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);


// --- 2. INTEGRACIÓN DEL SCROLLSPY (MARCAR LINK ACTIVO) ---
const navLinks = document.querySelectorAll('.sidebar nav a');

lenis.on('scroll', (e) => {
  const scrollY = e.animatedScroll;
  let currentSectionId = '';
  // Dynamically query to avoid detached Nodes created by Vue 2 root mount
  const dynamicSections = document.querySelectorAll('section[id]');
  dynamicSections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - window.innerHeight / 2) {
      currentSectionId = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSectionId}`) {
      link.classList.add('active');
    }
  });
});


// --- 3. SCROLL SNAPPING DE LÓGICA ROBUSTA ---
let snapTimeout = null;

lenis.on('scroll', (e) => {
  // Solo aplicamos snap si no estamos ya en medio de una animación de lenis programática
  // o si el usuario sigue haciendo scroll activamente.
  if (snapTimeout) clearTimeout(snapTimeout);

  snapTimeout = setTimeout(() => {
    // Buscamos dinámicamente las secciones por si Vue las recrea
    const dynamicSections = Array.from(document.querySelectorAll('section.full-page-section'));
    if (!dynamicSections.length) return;

    let closestSection = null;
    let minDistance = Infinity;

    dynamicSections.forEach(section => {
      // offsetTop es absoluto al documento
      const distance = Math.abs(window.scrollY - section.offsetTop);
      if (distance < minDistance) {
        minDistance = distance;
        closestSection = section;
      }
    });

    // Si nos detuvimos cerca de una sección pero no exactamente (margen de 5px para evitar loops por decimales)
    if (closestSection && minDistance > 5 && minDistance < window.innerHeight * 0.5) {
      lenis.scrollTo(closestSection, { duration: 0.6, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    }
  }, 150); // 150ms después de que termine de moverse la rueda/scroll
});


// --- 4. HACER QUE LOS CLICS EN LOS LINKS FUNCIONEN ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const t = this.getAttribute('href');
    if (t === '#') {
      lenis.scrollTo(0);
      return;
    }
    const id = t.substring(1);
    const targetEl = document.getElementById(id);
    if (targetEl) {
      lenis.scrollTo(targetEl, { offset: 0 });
    }
  });
});