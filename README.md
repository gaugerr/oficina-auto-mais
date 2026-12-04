# Mecânica Auto Mais

Site institucional da Mecânica Auto Mais, oficina em Erechim/RS. HTML, CSS e JavaScript puros, sem build e sem dependências.

## Rodar localmente

```bash
cd site
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Testar

```bash
node tests/check.mjs   # arquivos referenciados existem, sem script/estilo inline, hosts externos permitidos
```

## Publicação (Cloudflare Pages, deploy manual)

Projeto `oficina-auto-mais`, sem ligação com o GitHub. Produção: https://oficina-auto-mais.pages.dev

```bash
npx wrangler@latest pages deploy site --project-name oficina-auto-mais --branch main
```

Só roda depois de `wrangler login`. O `site/_headers` aplica a CSP e o cache. Domínio próprio ainda não configurado.

## Formulário de atendimento

A seção "Solicitar atendimento" (`#atendimento`) é um formulário que só monta a mensagem e abre o WhatsApp da oficina (`wa.me`) com o texto pronto. Nada é enviado nem guardado pelo site. Campos: nome, carro, tipo (revisão, problema ou orçamento), descrição, dia preferido e urgência (os dois últimos opcionais). A lógica está no fim de `site/js/main.js`. Sem JavaScript, a seção mostra só um botão de WhatsApp. Como coleta dados pessoais, a política de privacidade precisa ser preenchida antes do lançamento.

## Indexação (MVP fora do Google)

O site está bloqueado para buscadores de propósito, em três camadas: `<meta name="robots" content="noindex, nofollow">` em cada página, o cabeçalho `X-Robots-Tag` no `site/_headers` e nenhum sitemap. O `robots.txt` **não** bloqueia nada, porque um `Disallow` impediria os buscadores de ler o `noindex`. O `tests/check.mjs` falha se alguma dessas peças sumir.

Para a publicação oficial:
1. Tirar o `noindex, nofollow` das páginas (menos da privacidade, se quiser) e o `X-Robots-Tag` do `_headers`.
2. Criar `sitemap.xml` e apontar para ele no `robots.txt`.
3. Definir o domínio final e acrescentar `<link rel="canonical">` e `og:url`. Trocar a URL do `og:image` (hoje `oficina-auto-mais.pages.dev`).
4. Ajustar `tests/check.mjs`, que hoje exige o noindex e proíbe sitemap.

Não cadastrar no Google Search Console antes disso.

## Estrutura

- `site/`: o site (`index.html`, `privacidade.html`, `styles/`, `js/`, `fonts/`, `media/`, `_headers`).
- `assets/`: material original da oficina (fotos, vídeo, logo, textos). O site usa cópias otimizadas em `site/media/`.
- `tests/`: checagem estática.

## Mídia

`site/media/` tem as fotos em WebP (720 e 1280 px) geradas com `ffmpeg` a partir de `assets/fotos/`:

```bash
ffmpeg -i assets/fotos/oficina-2.png -vf scale=1280:-1 -c:v libwebp -quality 76 site/media/oficina-2-1280.webp
```

A placa do carro na foto da fachada foi coberta, tanto em `site/media/` quanto em `assets/fotos/fachada-1.png`.
A fonte é a Archivo (licença OFL, em `site/fonts/`).

## Pendências para confirmar com a oficina

- **WhatsApp:** confirmado pela oficina: (54) 9241-4346, sem o 9 extra. A placa da fachada e o Instagram mostram 99241-…, mas o número do site é o que vale.
- **Vídeo:** as pessoas que aparecem são Gilson, a esposa e o pai dele, segundo o responsável pelo projeto. O vídeo não tem legenda nem transcrição.
- **Café e água na recepção:** aparecem nas fotos, mas não estão citados no texto por falta de confirmação.
- **Logo:** o arquivo tem 150×150 px. Versão original ou em SVG fica para depois da venda do MVP.
- **Fotos de serviço em andamento e de Gilson:** não há. Ficam para depois da venda do MVP (a foto de Gilson só com autorização dele).
- **Bateria e escapamento:** aparecem sem descrição, porque os materiais só citam os nomes. Se a oficina quiser, passar o que fazem em cada um.
- **Avaliações do Google:** não incluídas. Entram só com permissão do dono.
- **Política de privacidade:** `site/privacidade.html` está vazia e com `noindex`. Preencher o texto e remover o `noindex` antes de publicar.
- **Rodapé:** não tem CNPJ nem razão social, por falta de dados. Incluir se a oficina quiser.
- **Domínio próprio:** o site está em `oficina-auto-mais.pages.dev`. Falta registrar e ligar um domínio, se a oficina quiser.
