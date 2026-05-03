# Mobile Responsiveness — Design Spec

**Date:** 2026-05-03
**Scope:** `index.html`, `assets/css/style.css` (inline script block)

---

## Context

The site was built desktop-only. There are zero `@media` queries. On viewports below ~700px, six multi-column grids overflow, the cover sidebar crushes the main content to near-zero width, the 3.8rem title overflows, and the nav bar is completely unusable. This spec describes the changes to make the site fully functional on mobile.

---

## Breakpoint Strategy

Single breakpoint: **`max-width: 700px`**

One breakpoint is sufficient for a long-form document site. A second breakpoint at 480px is out of scope — the single breakpoint handles both tablets and phones adequately.

---

## 1. Navigation — Hamburger Menu

### HTML changes (`index.html`)

Add a hamburger button inside `.nav-inner`, between `.nav-links` and `.nav-lang` (or after `.nav-lang`):

```html
<button class="nav-hamburger" aria-label="Menu" aria-expanded="false">☰</button>
```

The existing `.nav-links` and `.nav-lang` remain in the DOM; they are shown/hidden via CSS class.

### CSS changes

At mobile breakpoint:
- `nav` changes from `height: 64px` to `min-height: 64px` so the open dropdown can expand
- Hide `.nav-links` and `.nav-lang`
- Show `.nav-hamburger` button (hidden on desktop via `display: none`)
- When `.nav-inner` has class `nav-open`:
  - `.nav-inner` switches to `flex-wrap: wrap; align-items: flex-start`
  - `.nav-links` and `.nav-lang` become visible, full-width (`width: 100%`)
  - `.nav-links` becomes `flex-direction: column`
  - `.nav-lang` is left-aligned, shown below the links

### JS changes (inline script in `index.html`)

```js
const hamburger = document.querySelector('.nav-hamburger');
const navInner  = document.querySelector('.nav-inner');

hamburger.addEventListener('click', () => {
  const open = navInner.classList.toggle('nav-open');
  hamburger.textContent = open ? '✕' : '☰';
  hamburger.setAttribute('aria-expanded', open);
});

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navInner.classList.remove('nav-open');
    hamburger.textContent = '☰';
    hamburger.setAttribute('aria-expanded', false);
  });
});
```

---

## 2. Cover Section

| Property | Desktop | Mobile |
|---|---|---|
| `grid-template-columns` | `1fr 280px` | `1fr` (sidebar stacks below) |
| `.cover-title-en` font-size | `3.8rem` | `2.4rem` |
| `.cover` min-height | `calc(100vh - 64px)` | `auto` |
| `.cover-main` padding | `48px 40px 48px 0` | `32px 0 28px` |
| `.cover-sidebar` border-left | none | none (already) |
| `.cover-meta-row` gap | `32px` | `16px` |

`.cover-main` has `border-right: 1px solid var(--rule)` — must be explicitly set to `none` on mobile, otherwise a dividing line appears below the main content area.

---

## 3. Grid Collapses

All multi-column grids switch to `1fr` at mobile:

| Element | Desktop columns | Mobile |
|---|---|---|
| `.the-work-inner` | `1fr 1fr` | `1fr` |
| `.work-col:first-child` | `border-right` | remove border |
| `.dims-grid` | `1fr 1fr 1fr` | `1fr` |
| `.dl-grid` | `1fr 1fr` | `1fr` |
| `.author-inner` | `1fr 1fr` | `1fr` |
| `.footer-inner` | `1fr auto 1fr` | `1fr` |
| `.footer-bottom` | flex row | `flex-direction: column; gap: 8px` |
| `.footer-right` | `text-align: right` | `text-align: left` |

---

## 4. Typography Scale-Down

| Element | Desktop | Mobile |
|---|---|---|
| `.cover-title-en` | `3.8rem` | `2.4rem` |
| `.dims-title` | `2.2rem` | `1.6rem` |
| `.author-name` | `1.9rem` | `1.5rem` |

Body text (`1.1rem`) and UI labels stay the same — they're already small and readable.

---

## 5. Spacing Adjustments

| Property | Desktop | Mobile |
|---|---|---|
| `.section-inner` padding | `0 36px` | `0 20px` |
| Section vertical padding (all `52px 0` sections) | `52px 0` | `36px 0` |
| `footer` padding | `32px 0` | `24px 0` |

---

## 6. Cite Block Layout

`.cite-block` uses `align-items: flex-start; justify-content: space-between` with the copy button inline. On narrow screens the button gets squashed against the monospace text.

At mobile: `.cite-block` switches to `flex-direction: column; gap: 12px` so the button appears below the citation text.

---

## 7. Cover Relevance Bar

`.cover-relevance-bar` has `padding: 10px 36px`. On mobile this should match `.section-inner` padding: `10px 20px`.

---

## Implementation Notes

- All CSS changes go in a single `@media (max-width: 700px)` block appended to the end of `style.css`
- JS hamburger logic added to the existing inline `<script type="module">` block in `index.html`
- Hamburger button HTML added to `index.html` inside `.nav-inner`
- No new files, no dependencies

---

## Verification

1. Open in Chrome DevTools → toggle device toolbar → iPhone SE (375px) and iPad (768px)
2. Check nav hamburger opens/closes, links work, menu closes on link click
3. Scroll through all sections — nothing overflows horizontally
4. Cover title fits in one or two lines without overflow
5. All grids are single-column
6. Cite copy button is below citation text
7. Toggle EN/PT — layout holds in both languages
