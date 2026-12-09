/*
 * Contrat de slug du paquet : l'option `slugify` passée au plugin est transmise
 * telle quelle à markdown-it-anchor (ancres des titres h1–h4).
 *
 * Convention recommandée côté sites (doc-rdv-service-public) :
 * `@sindresorhus/slugify` avec `{ decamelize: false }`, pour coïncider avec le
 * filtre `slugify` d'Eleventy et l'injection d'id de titres côté éditeur.
 * Le test de coïncidence avec Eleventy lui-même vit dans le repo du site.
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const MarkdownIt = require("markdown-it");
const markdownItDsfr = require("../index.js");
const slugify = require("@sindresorhus/slugify");

const FIXTURES = [
  "Comment ça marche",
  "Été 2024 !",
  "Prendre un rendez-vous",
  "FAQ & dépannage",
  "ProblèmeConnu", // pas de découpe camelCase attendue
  "  Espaces  en  trop  ",
  "Étape 1 : préparer",
];

const headingId = (s) => slugify(s, { decamelize: false });

test("le slugify passé au plugin est transmis à markdown-it-anchor", () => {
  const md = new MarkdownIt({ html: true }).use(markdownItDsfr, {
    slugify: (s) => headingId(s),
  });
  for (const s of FIXTURES) {
    const html = md.render(`# ${s}\n`);
    assert.ok(
      html.includes(`id="${headingId(s)}"`),
      `ancre attendue id="${headingId(s)}" dans : ${html}`,
    );
  }
});

test("convention recommandée : decamelize:false (pas de découpe camelCase)", () => {
  assert.equal(headingId("ProblèmeConnu"), "problemeconnu");
});
