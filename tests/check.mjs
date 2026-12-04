// Checagem estática do site: arquivos referenciados existem e as regras do projeto valem.
// Uso: node tests/check.mjs
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const raiz = join(dirname(new URL(import.meta.url).pathname), '..', 'site');
const permitidos = ['wa.me', 'www.google.com', 'www.instagram.com', 'schema.org', 'oficina-auto-mais.pages.dev'];
const WHATSAPP = '555492414346'; // (54) 9241-4346
const TELEFONE = '+555431947503'; // (54) 3194-7503
const CREDITO = '5551980614158'; // crédito do desenvolvedor no rodapé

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

  // MVP fora do Google: noindex em toda página
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/, `${pagina}: falta noindex`);

  // Contatos: todo link aponta para o número certo, e o número exibido bate com o destino
  for (const [, n] of html.matchAll(/(?:href|data-wa)="https:\/\/wa\.me\/(\d+)/g)) assert.ok([WHATSAPP, CREDITO].includes(n), `${pagina}: wa.me com número inesperado: ${n}`);
  for (const [, n] of html.matchAll(/href="tel:([^"]+)"/g)) assert.equal(n, TELEFONE, `${pagina}: tel: inesperado`);
  for (const [n] of html.matchAll(/\(54\) [\d-]{9}/g)) assert.ok(['(54) 9241-4346', '(54) 3194-7503'].includes(n), `${pagina}: número exibido inesperado: ${n}`);

  console.log(`ok ${pagina}: ${refs.length} referências locais, hosts externos: ${[...externos].join(', ') || 'nenhum'}`);
}

const css = readFileSync(join(raiz, 'styles/main.css'), 'utf8');
for (const [, r] of css.matchAll(/url\("([^"]+)"\)/g)) assert.ok(existsSync(join(raiz, 'styles', r)), `arquivo ausente no CSS: ${r}`);
for (const cl of new Set([...readFileSync(join(raiz, 'index.html'), 'utf8').matchAll(/class="(btn--[a-z]+)/g)].map((m) => m[1]))) assert.ok(css.includes(`.${cl}`), `classe de botão sem CSS: ${cl}`);

// Indexação: robots.txt sem Disallow (para o noindex ser lido), header X-Robots-Tag e sem sitemap
const robots = readFileSync(join(raiz, 'robots.txt'), 'utf8');
assert.doesNotMatch(robots, /^\s*Disallow:\s*\S/mi, 'robots.txt bloqueia o rastreamento e esconderia o noindex');
assert.doesNotMatch(robots, /sitemap/i, 'robots.txt aponta para sitemap durante o MVP');
assert.ok(!existsSync(join(raiz, 'sitemap.xml')), 'sitemap.xml não deve existir durante o MVP');
assert.match(readFileSync(join(raiz, '_headers'), 'utf8'), /X-Robots-Tag: noindex/, '_headers sem X-Robots-Tag noindex');
assert.ok(existsSync(join(raiz, 'favicon.ico')), 'favicon.ico ausente');

console.log('ok main.css, robots.txt, _headers');
