// Checagem estática do site: arquivos referenciados existem e as regras do projeto valem.
// Uso: node tests/check.mjs
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const raiz = join(dirname(new URL(import.meta.url).pathname), '..', 'site');
const permitidos = ['wa.me', 'www.google.com', 'www.instagram.com', 'schema.org'];

for (const pagina of ['index.html', 'privacidade.html']) {
  const html = readFileSync(join(raiz, pagina), 'utf8');

  const refs = [...html.matchAll(/\b(?:src|href|srcset|poster)="([^"]+)"/g)]
    .flatMap(([, v]) => v.split(',').map((s) => s.trim().split(/\s+/)[0]))
    .filter((r) => r && !/^(https?:|tel:|#|mailto:)/.test(r))
    .map((r) => r.split('#')[0]);
  for (const r of refs) assert.ok(existsSync(join(raiz, r)), `${pagina}: arquivo ausente: ${r}`);

  assert.doesNotMatch(html, /<script(?![^>]*(src=|type="application\/ld\+json"))/, `${pagina}: script inline`);
  assert.doesNotMatch(html, /\sstyle=|\son[a-z]+=/, `${pagina}: style ou evento inline`);
  assert.doesNotMatch(html, /<img(?![^>]*\swidth=)[^>]*>/, `${pagina}: img sem width/height`);
  assert.doesNotMatch(html, /<img(?![^>]*\salt=)[^>]*>/, `${pagina}: img sem alt`);
  for (const [tag] of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) assert.match(tag, /rel="noopener/, `${pagina}: target=_blank sem rel`);

  const externos = new Set([...html.matchAll(/https?:\/\/([^/"';\s]+)/g)].map((m) => m[1]));
  for (const h of externos) assert.ok(permitidos.includes(h), `${pagina}: host externo inesperado: ${h}`);

  console.log(`ok ${pagina}: ${refs.length} referências locais, hosts externos: ${[...externos].join(', ')}`);
}

const css = readFileSync(join(raiz, 'styles/main.css'), 'utf8');
for (const [, r] of css.matchAll(/url\("([^"]+)"\)/g)) assert.ok(existsSync(join(raiz, 'styles', r)), `arquivo ausente no CSS: ${r}`);
console.log('ok main.css');
