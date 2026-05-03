const SUPPORTED = ['en', 'pt'];
const DEFAULT_LANG = 'en';

let currentLang = DEFAULT_LANG;
const cache = {};

const CURRENT_YEAR = String(new Date().getFullYear());

function applyTranslations(t) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key].replaceAll('{{year}}', CURRENT_YEAR);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) el.innerHTML = t[key].replaceAll('{{year}}', CURRENT_YEAR);
  });
  document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en-US';
  document.querySelectorAll('.nav-lang span').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
  });
}

async function loadTranslations(lang) {
  if (cache[lang]) return cache[lang];
  const res = await fetch(`assets/js/translations/${lang}.json`);
  cache[lang] = await res.json();
  return cache[lang];
}

export async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return;
  currentLang = lang;
  const t = await loadTranslations(lang);
  applyTranslations(t);
  localStorage.setItem('lang', lang);
}

export function getCurrentLang() {
  return currentLang;
}

// Init on page load
const saved = localStorage.getItem('lang');
const initial = SUPPORTED.includes(saved) ? saved : DEFAULT_LANG;
setLanguage(initial);
