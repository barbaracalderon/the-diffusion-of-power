# A Difusão do Poder


![Website seção de capa](assets/images/capa.png)

Um site bilíngue de apresentação acadêmica para *Rede TOR e Atores Não-estatais: uma análise de difusão de poder em três dimensões*, dissertação de 2018 de Barbara Calderon (UFSC, Brasil).

[🇬🇧 Read in English](README.md)

---

## Sobre

Este site apresenta um único artigo acadêmico com foco em clareza, acessibilidade e qualidade editorial. Foi concebido como um arquivo pessoal e referência — não como um portfólio geral. O artigo dialoga com a teoria do poder estrutural de Susan Strange, examinando como o poder econômico se difunde por instituições e mercados internacionais.

O site é completamente bilíngue. Os visitantes podem alternar entre inglês e português a qualquer momento — todo o texto (resumo, metadados, nota da autora e formatos de citação) muda de idioma sem recarregar a página.

## Artigo

**Título:** Rede TOR e Atores Não-estatais: uma análise de difusão de poder em três dimensões  
**Autora:** Barbara Calderon  
**Ano:** 2018  
**Instituição:** Universidade Federal de Santa Catarina (UFSC), Brasil  
**Área:** Economia Política Internacional  
**Base Teórica:** Teoria do poder estrutural de Susan Strange  
**Disponível em:** Português (PT) · Inglês (EN)

![Website seção dimensões](assets/images/dimensoes.png)

## Estrutura do Site

| Seção | Descrição |
|-------|-----------|
| `01` Capa | Título, metadados de publicação, barra de relevância, CTA de download |
| `02` O Trabalho | Resumo bilíngue, contexto teórico |
| `03` Três Dimensões | Autoridade / Controle / Resultados — o quadro central do artigo |
| `04` Download | Links para download dos PDFs (EN + PT), acesso aberto |
| `05` Citação | Formatos BibTeX, APA e ABNT com cópia em um clique |
| `06` Autora | Contexto acadêmico de 2018 e atualização profissional de 2026 |
| `07` Rodapé | Colofão, ano, links |

## Design

A linguagem visual é editorial e acadêmica — inspirada em publicações impressas de longa forma. Principais escolhas:

- **Sem bordas arredondadas.** Geometria afiada em todo o site.
- **Três tipografias:** `Libre Baskerville` (serifada para o corpo do texto), `Cormorant Garamond` (acento/itálico), `Space Mono` (rótulos, UI, citações).
- **Alternância de alto contraste:** seções azul-marinho escuras (`#1a1a2e`) e seções branco-gelo claras (`#f0eff9`) criam ritmo sem ruído visual.
- **Acento azul** (`#1635a8`) usado com parcimônia — linhas de régua, links, estados ativos.
- **Rótulos monoespaçados** marcam números de seção e elementos de interface, reforçando o registro acadêmico.

## Tecnologia

Este é um site estático — sem framework, sem etapa de build.

```
index.html          Ponto de entrada
assets/
  css/style.css     Todos os estilos
  js/               JavaScript (alternância i18n, copiar para área de transferência, interações)
  pdfs/             PDFs do artigo (EN + PT)
vercel.json         Cabeçalhos de cache e configuração de deploy
```

## Rodando Localmente

```bash
python -m http.server 8000
```

Depois abra [http://localhost:8000](http://localhost:8000) no seu navegador.

## Deploy

Publicado na [Vercel](https://vercel.com). O `vercel.json` configura:

- Cache de longa duração para PDFs e arquivos estáticos
- Sem cache para `index.html`, garantindo que os visitantes sempre recebam a versão mais recente

Para publicar sua própria cópia: faça um fork deste repositório e conecte-o a um projeto na Vercel. Nenhum comando de build é necessário — a Vercel serve o `index.html` diretamente.

## Internacionalização

A alternância de idioma é feita no lado do cliente por uma implementação leve de i18n em JavaScript. Todas as strings traduzíveis carregam um atributo `data-i18n` ou `data-i18n-html`. Nenhuma biblioteca externa de i18n é utilizada.

## Licença

O código do site é open source. O conteúdo do artigo (texto e PDFs) é © Barbara Calderon, 2018. Citação é bem-vinda; reprodução requer atribuição.

---

Desenvolvido com [Claude Code](https://claude.ai/code) da Anthropic.
