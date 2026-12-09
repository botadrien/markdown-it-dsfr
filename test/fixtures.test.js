// Rendu de l'échantillon canonique test/fixtures/containers.md :
// chaque conteneur de la syntaxe produit sa classe DSFR.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const MarkdownIt = require("markdown-it");
const markdownItDsfr = require("../index.js");

const md = new MarkdownIt({ html: true }).use(markdownItDsfr);
const fixture = fs.readFileSync(
  path.join(__dirname, "fixtures", "containers.md"),
  "utf8",
);
const html = md.render(fixture).replace(/\s+/g, " ");

test("fixture canonique : toutes les classes DSFR sont rendues", () => {
  for (const cls of [
    "fr-alert--info",
    "fr-alert--success",
    "fr-alert--warning",
    "fr-alert--error",
    "fr-callout",
    "fr-highlight",
    "fr-quote",
    "fr-accordion",
    "steps",
    "tiles",
  ]) {
    assert.ok(html.includes(cls), `classe manquante dans le rendu : ${cls}`);
  }
});

test("fixture canonique : la citation rend son image (arg de la ligne d'ouverture)", () => {
  assert.match(html, /<img src="\s*\/img\/logo\.svg"/);
});
