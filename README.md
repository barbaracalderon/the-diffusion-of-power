# The Diffusion of Power

![Website cover section](assets/images/cover.png)

A bilingual academic paper showcase site for *The Tor Network and Non-state Actors: an analysis of the diffusion of power in three dimensions*, a 2018 dissertation by Barbara Calderon (UFSC, Brazil).

[🇧🇷 Leia em Português](README.pt-br.md)

---

## About

This site presents a single academic paper with a focus on clarity, accessibility, and editorial quality. It is designed as a personal archive and reference — not a portfolio hub. The paper engages with Susan Strange's structural power theory, examining how economic power is diffused across international institutions and markets.

The site is fully bilingual. Visitors can toggle between English and Portuguese at any point, with all text — abstract, metadata, author note, and citation formats — switching language without a page reload.

## Paper

**Title:** The Tor Network and Non-state Actors: an analysis of the diffusion of power in three dimensions  
**Author:** Barbara Calderon  
**Year:** 2018  
**Institution:** Universidade Federal de Santa Catarina (UFSC), Brazil  
**Field:** International Political Economy  
**Theoretical Basis:** Susan Strange's structural power framework  
**Available in:** Portuguese (PT) · English (EN)

![Website dimensions section](assets/images/dimensions.png)

## Site Structure

| Section | Description |
|---------|-------------|
| `01` Cover | Title, publication metadata, relevance bar, download CTA |
| `02` The Work | Bilingual abstract, theoretical context |
| `03` Three Dimensions | Authority / Control / Outcomes — the paper's core framework |
| `04` Download | PDF download links (EN + PT), open access |
| `05` Cite | BibTeX, APA, and ABNT citation formats with one-click copy |
| `06` Author | 2018 academic context and 2026 professional update |
| `07` Footer | Colophon, year, links |

## Design

The visual language is editorial and academic — inspired by longform print publications. Key choices:

- **No rounded corners.** Sharp geometry throughout.
- **Three typefaces:** `Libre Baskerville` (body serif), `Cormorant Garamond` (accent/italic), `Space Mono` (labels, UI, citations).
- **High contrast alternation:** dark navy sections (`#1a1a2e`) and light off-white sections (`#f0eff9`) create rhythm without visual noise.
- **Blue accent** (`#1635a8`) used sparingly — rule lines, links, active states.
- **Monospace labels** mark section numbers and UI elements, grounding the academic register.

## Stack

This is a static site — no framework, no build step.

```
index.html          Entry point
assets/
  css/style.css     All styles
  js/               JavaScript (i18n toggle, copy-to-clipboard, interactions)
  pdfs/             Paper PDFs (EN + PT)
vercel.json         Cache headers and deployment config
```

## Running Locally

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Deployment

Deployed on [Vercel](https://vercel.com). The `vercel.json` configures:

- Long-lived caching for PDFs and static assets
- No-cache on `index.html` to ensure visitors always receive the latest version

To deploy your own copy: fork this repository and connect it to a Vercel project. No build command needed — Vercel serves `index.html` directly.

## Internationalization

Language switching is handled client-side via a lightweight i18n implementation in JavaScript. All translatable strings carry a `data-i18n` or `data-i18n-html` attribute. No external i18n library is used.

## License

The site code is open source. The paper content (text and PDFs) is © Barbara Calderon, 2018. Citation is welcome; reproduction requires attribution.

---

Built with [Claude Code](https://claude.ai/code) by Anthropic.
