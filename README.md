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

- **WhatsApp:** o site usa (54) 9241-4346. A placa da fachada e o Instagram mostram 99241-…, com um 9 a mais. Confirmar qual abre a conversa.
- **Vídeo:** `video1.mp4` foi baixado de um post. Confirmar que é da oficina e que as pessoas que aparecem autorizaram o uso. Ele não tem legenda nem transcrição.
- **Café e água na recepção:** aparecem nas fotos, mas não estão citados no texto por falta de confirmação.
- **Logo:** o arquivo tem 150×150 px. Pedir a versão original ou em SVG.
- **Fotos de serviço em andamento:** não há. Ajudariam muito na galeria.
- **Avaliações do Google:** não incluídas. Entram só com permissão do dono.
- **Política de privacidade:** `site/privacidade.html` está vazia e com `noindex`. Preencher o texto e remover o `noindex` antes de publicar.
- **Rodapé:** não tem CNPJ nem razão social, por falta de dados. Incluir se a oficina quiser.
- **Domínio e publicação:** fora do escopo. Fazer só com autorização.
