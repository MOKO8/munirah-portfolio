/* ================================================
   MUNIRAH HAMZA — Portfolio JavaScript
   ================================================ */

/* ── Loading Screen ── */
const loaderScreen = document.getElementById('loader');
const loaderBar    = document.getElementById('loaderBar');
if (loaderScreen && loaderBar) {
  loaderBar.style.width = '65%';
  window.addEventListener('load', () => {
    loaderBar.style.width = '100%';
    setTimeout(() => loaderScreen.classList.add('hidden'), 420);
  });
}

/* ── Back to Top ── */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Theme Toggle ── */
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');

function applyTheme(t) {
  html.setAttribute('data-theme', t);
  if (themeBtn) {
    themeBtn.querySelector('i').className = t === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
  localStorage.setItem('theme', t);
}

const saved = localStorage.getItem('theme') || 'dark';
applyTheme(saved);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
}

/* ── Navbar Scroll ── */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  highlightNav();
}, { passive: true });

/* ── Mobile Nav ── */
const mobBtn = document.querySelector('.nav-mob-btn');
const navLinks = document.querySelector('.nav-links');
if (mobBtn) {
  mobBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
}
document.addEventListener('click', e => {
  if (navLinks && !navLinks.contains(e.target) && !mobBtn?.contains(e.target)) {
    navLinks.classList.remove('open');
  }
});

/* ── Active Nav Link on Scroll ── */
function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  links.forEach(l => {
    l.classList.remove('active');
    if (l.getAttribute('href') === '#' + current || l.getAttribute('href') === `./${current}.html`) {
      l.classList.add('active');
    }
  });
}

/* ── Typing Effect ── */
const typingEl = document.getElementById('typingText');
if (typingEl) {
  const words = [
    'Motion Graphic Designer',
    'Animation Artist',
    'Brand Identity Creator',
    'Visual Storyteller',
    'مصممة موشن جرافيك'
  ];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    typingEl.textContent = deleting ? word.slice(0, ci - 1) : word.slice(0, ci + 1);
    deleting ? ci-- : ci++;

    if (!deleting && ci === word.length) {
      setTimeout(() => { deleting = true; type(); }, 2200);
      return;
    }
    if (deleting && ci === 0) {
      deleting = false;
      wi = (wi + 1) % words.length;
    }
    setTimeout(type, deleting ? 45 : 95);
  }
  setTimeout(type, 800);
}

/* ── CV Flip Card ── */
const cvCard = document.getElementById('cvCard');
if (cvCard) {
  /* Set height to max of front/back */
  function fixCardHeight() {
    const front = cvCard.querySelector('.cv-front');
    const back  = cvCard.querySelector('.cv-back');
    if (!front || !back) return;
    back.style.visibility = 'hidden';
    back.style.transform = 'none';
    const h = Math.max(front.offsetHeight, back.offsetHeight);
    cvCard.style.height = h + 'px';
    back.style.transform = '';
    back.style.visibility = '';
  }
  window.addEventListener('load', fixCardHeight);
  window.addEventListener('resize', fixCardHeight);

  cvCard.addEventListener('click', () => cvCard.classList.toggle('flipped'));
  cvCard.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cvCard.classList.toggle('flipped');
    }
  });
  cvCard.setAttribute('tabindex', '0');
  cvCard.setAttribute('role', 'button');
  cvCard.setAttribute('aria-label', 'Click to flip CV between English and Arabic');
}

/* ── Scroll Animations (IntersectionObserver) ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach(el => observer.observe(el));

/* ── Ensure all videos play (fallback for browsers that block autoplay) ── */
document.querySelectorAll('video[autoplay]').forEach(vid => {
  vid.muted = true;
  vid.play().catch(() => {});
});

/* ── Portfolio Filter ── */
const filterBtns = document.querySelectorAll('.filter-btn');
const projSections = document.querySelectorAll('.proj-section[data-cat]');

if (filterBtns.length && projSections.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      projSections.forEach(s => {
        if (cat === 'all' || s.dataset.cat.includes(cat)) {
          s.classList.remove('hidden');
        } else {
          s.classList.add('hidden');
        }
      });
    });
  });
}

/* ── Photo Gallery: Modal + Lightbox ── */
const galleryBox   = document.getElementById('galleryBox');
const galleryModal = document.getElementById('galleryModal');
const galleryModalClose = document.getElementById('galleryModalClose');
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbClose   = document.getElementById('lbClose');
const lbPrev    = document.getElementById('lbPrev');
const lbNext    = document.getElementById('lbNext');
const lbCounter = document.getElementById('lbCounter');

const galleryPhotos = [
  'motion graphic designer/Photos/photo_2025-10-30_15-34-03.jpg',
  'motion graphic designer/Photos/photo_2025-10-30_15-34-04.jpg',
  'motion graphic designer/Photos/photo_2025-10-30_15-34-05.jpg',
  'motion graphic designer/Photos/photo_2025-10-30_15-34-05 .jpg',
  'motion graphic designer/Photos/photo_2025-10-30_15-34-05 B.jpg',
  'motion graphic designer/Photos/photo_2025-10-30_15-34-05 M.jpg',
  'motion graphic designer/Photos/photo_2025-10-30_15-34-05 V.jpg',
];
let lbIndex = 0;

function openLightbox(index) {
  lbIndex = ((index % galleryPhotos.length) + galleryPhotos.length) % galleryPhotos.length;
  lbImg.src = galleryPhotos[lbIndex];
  lbCounter.textContent = (lbIndex + 1) + ' / ' + galleryPhotos.length;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
function openGalleryModal() {
  galleryModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeGalleryModal() {
  galleryModal.classList.remove('open');
  document.body.style.overflow = '';
}

if (galleryBox) {
  galleryBox.addEventListener('click', e => {
    if (!e.target.closest('img')) openGalleryModal();
  });
}
galleryModalClose?.addEventListener('click', closeGalleryModal);
galleryModal?.addEventListener('click', e => { if (e.target === galleryModal) closeGalleryModal(); });

/* images inside the small gallery box */
document.querySelectorAll('#photoGallery img').forEach((img, i) => {
  img.addEventListener('click', e => { e.stopPropagation(); openLightbox(i); });
});
/* images inside the full modal */
document.querySelectorAll('.gallery-modal-grid img').forEach(img => {
  img.addEventListener('click', () => openLightbox(Number(img.dataset.index)));
});

lbClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
lbPrev?.addEventListener('click', () => openLightbox(lbIndex - 1));
lbNext?.addEventListener('click', () => openLightbox(lbIndex + 1));

document.addEventListener('keydown', e => {
  if (lightbox?.classList.contains('open')) {
    if (e.key === 'ArrowLeft')  lbPrev?.click();
    if (e.key === 'ArrowRight') lbNext?.click();
    if (e.key === 'Escape')     closeLightbox();
  } else if (galleryModal?.classList.contains('open') && e.key === 'Escape') {
    closeGalleryModal();
  }
});

/* ── Smooth anchor scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navLinks?.classList.remove('open');
    }
  });
});
