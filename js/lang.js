function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-lang-ar]').forEach(el => {
    el.textContent = lang === 'ar' ? el.dataset.langAr : el.dataset.langEn;
  });
}

setLanguage('ar');





// كشف العناصر عند التمرير
function revealOnScroll() {
  const elements = document.querySelectorAll('.animate-fade');
  const windowHeight = window.innerHeight;

  elements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);



function revealSectionOnScroll() {
  const section = document.querySelector('.animate-fade-section');
  if (!section) return;

  const top = section.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (top < windowHeight - 100) {
    section.classList.add('visible');
  }
}

window.addEventListener('scroll', revealSectionOnScroll);
window.addEventListener('load', revealSectionOnScroll);


function revealOnScroll() {
  const el = document.querySelector('.animate-fade-section');
  if (!el) return;

  const top = el.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (top < windowHeight / 1.3) {
    el.classList.add('visible');
  }
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

