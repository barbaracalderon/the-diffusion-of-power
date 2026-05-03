import { getCurrentLang } from './i18n.js';

function initCite() {
  const tabs = document.querySelectorAll('.cite-tab');
  const panels = document.querySelectorAll('.cite-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-cite');
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      panels.forEach(p => p.classList.toggle('active', p.getAttribute('data-panel') === target));
    });
  });

  document.querySelectorAll('.cite-copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const target = btn.getAttribute('data-copy-target');
      const node = document.getElementById('cite-text-' + target);
      if (!node) return;
      const text = node.innerText.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);
      }
      const originalText = btn.textContent;
      btn.textContent = btn.getAttribute('data-copied-label') || '✓ Copied';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('copied');
      }, 1600);
    });
  });
}

document.addEventListener('DOMContentLoaded', initCite);
