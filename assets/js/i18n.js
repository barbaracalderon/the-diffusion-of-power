const SUPPORTED = ['en', 'pt'];
const DEFAULT_LANG = 'en';

let currentLang = DEFAULT_LANG;
let translations = {};

async function loadTranslations(lang) {
  const res = await fetch(`assets/js/translations/${lang}.json`);
  if (!res.ok) throw new Error(`Failed to load translations for: ${lang}`);
  return res.json();
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[key] !== undefined) el.textContent = translations[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (translations[key] !== undefined) el.innerHTML = translations[key];
  });
  document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en-US';
  document.querySelectorAll('.nav-lang span').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
  });
}

export async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return;
  currentLang = lang;
  translations = await loadTranslations(lang);
  applyTranslations();
  localStorage.setItem('lang', lang);
}

export function getCurrentLang() {
  return currentLang;
}

// Init on page load
const saved = localStorage.getItem('lang');
const initial = SUPPORTED.includes(saved) ? saved : DEFAULT_LANG;
setLanguage(initial);
