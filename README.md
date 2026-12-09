# markdown-it-dsfr

Plugin [markdown-it](https://github.com/markdown-it/markdown-it) qui ajoute des
conteneurs pour le [Système de Design de l'État (DSFR)](https://www.systeme-de-design.gouv.fr/) :
alertes, encadrés, mises en exergue, citations, accordéons, étapes numérotées, tuiles.
Framework-agnostique : Eleventy, Astro, VitePress, Nuxt Content, markdown-it nu, navigateur.

Extrait de `doc-rdv-service-public-eleventy` pour être consommé comme un vrai
package (site Eleventy, démo Sveltia × lexical-dsfr, etc.).

## Installation

```sh
npm install markdown-it-dsfr
```

## Utilisation

```js
const MarkdownIt = require("markdown-it");
const markdownItDsfr = require("markdown-it-dsfr");

const md = new MarkdownIt({ html: true }).use(markdownItDsfr, {
  // optionnel — transmis tel quel à markdown-it-anchor (ancres des titres h1–h4)
  slugify: (s) => s.trim().toLowerCase().replace(/\s+/g, "-"),
});
```

Eleventy :

```js
eleventyConfig.amendLibrary("md", (md) =>
  md.use(markdownItDsfr, { slugify: eleventyConfig.getFilter("slugify") })
);
```

Navigateur / bundler (Vite, webpack…) :

```js
import MarkdownIt from "markdown-it";
import dsfr from "markdown-it-dsfr";

const md = new MarkdownIt({ html: true }).use(dsfr);
```

## Syntaxe

Voir `syntax.js` (source de vérité des marqueurs) et `test/fixtures/containers.md`
(échantillon canonique rendu par les tests).

| Conteneur | Syntaxe | Rendu DSFR |
| --- | --- | --- |
| Alerte | `:::info\|success\|warning\|error Titre optionnel` … `:::` | `<div class="fr-alert fr-alert--…">` |
| Encadré | `:::callout Titre optionnel` … `:::` | `<div class="fr-callout">` |
| Mise en exergue | `:::highlight` … `:::` | `<div class="fr-highlight">` |
| Citation | `:::quote /url/image.png optionnel` … `:::` | `<figure class="fr-quote fr-quote--column">` |
| Accordéon | `??? Titre` … `???` | `<section class="fr-accordion">` |
| Étapes | `::::steps` + `:::step Titre` … `:::` + `::::` | `<ol class="steps">` |
| Tuiles | `::::tiles` + `:::tile Titre \| lien` … `:::` + `::::` | grille de tuiles |

Le plugin fournit aussi les ancres de titres (`markdown-it-anchor`, niveaux 1–4)
et `<table class="fr-table">`. `dsfr-content.css` (export `markdown-it-dsfr/dsfr-content.css`)
style les étapes et tuiles.

## Contrat partagé avec lexical-dsfr

[`lexical-dsfr`](https://github.com/botadrien/lexical-dsfr) rend les 5 premiers
conteneurs comme nœuds Lexical WYSIWYG dans Sveltia CMS et **round-trip exactement
cette syntaxe** en markdown (import/export/collage/raccourcis clavier) : le contenu
édité dans le CMS se rend tel quel ici, sans conversion.

## Tests

```sh
npm install
npm test   # node --test test/
```
