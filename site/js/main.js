// Destaca o dia de hoje na tabela de horários (fuso de Erechim).
const hoje = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Sao_Paulo' }).format(new Date());
document.querySelector(`[data-dia="${hoje}"]`)?.setAttribute('aria-current', 'date');

// Revela fotos, divisores e linhas de serviço quando entram na tela.
// O que já ficou para cima (rolagem rápida ou link com âncora) também é revelado.
const revelar = new IntersectionObserver((itens) => {
  for (const item of itens) {
    if (!item.isIntersecting && item.boundingClientRect.top > 0) continue;
    item.target.classList.add('em');
    revelar.unobserve(item.target);
  }
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('[data-rev]').forEach((el) => revelar.observe(el));

// Um salto de rolagem (clique no menu) passa por itens sem que o observer avise: revela o que ficou acima.
let aguardando = false;
addEventListener('scroll', () => {
  if (aguardando) return;
  aguardando = true;
  requestAnimationFrame(() => {
    aguardando = false;
    for (const el of document.querySelectorAll('[data-rev]:not(.em)')) {
      if (el.getBoundingClientRect().bottom >= 0) continue;
      el.classList.add('em');
      revelar.unobserve(el);
    }
  });
}, { passive: true });

// O mapa do Google só carrega quando a pessoa pede.
const mapa = document.querySelector('[data-mapa]');
mapa?.querySelector('button').addEventListener('click', () => {
  const quadro = document.createElement('iframe');
  quadro.src = mapa.dataset.src;
  quadro.title = 'Mapa com a localização da Mecânica Auto Mais';
  quadro.referrerPolicy = 'strict-origin-when-cross-origin';
  quadro.allowFullscreen = true;
  mapa.replaceChildren(quadro);
});

// Galeria: abre a foto ampliada no <dialog> nativo (Esc fecha, setas trocam de foto).
const figuras = [...document.querySelectorAll('.g')];
if (figuras.length && typeof HTMLDialogElement === 'function') {
  const caixa = document.createElement('dialog');
  caixa.className = 'ampliar';
  caixa.setAttribute('aria-label', 'Foto ampliada');
  const foto = document.createElement('img');
  foto.width = foto.height = 1280;
  const legenda = document.createElement('p');
  let atual = 0;

  const mostrar = (i) => {
    atual = (i + figuras.length) % figuras.length;
    const img = figuras[atual].querySelector('img');
    foto.src = img.src; // versão de 1280 px
    foto.alt = img.alt;
    legenda.textContent = figuras[atual].querySelector('figcaption').textContent;
  };
  const botao = (texto, classe, acao) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `btn ${classe}`;
    b.textContent = texto;
    b.addEventListener('click', acao);
    return b;
  };

  const anterior = botao('Anterior', 'btn--contorno ampliar__ant', () => mostrar(atual - 1));
  const fechar = botao('Fechar', 'btn--vermelho ampliar__fechar', () => caixa.close());
  const proxima = botao('Próxima', 'btn--contorno ampliar__prox', () => mostrar(atual + 1));
  caixa.append(foto, legenda, anterior, fechar, proxima);
  caixa.addEventListener('click', (e) => { if (e.target === caixa) caixa.close(); });
  caixa.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });
  document.body.append(caixa);

  figuras.forEach((fig, i) => fig.querySelector('.g__abrir').addEventListener('click', () => {
    mostrar(i);
    caixa.showModal();
  }));
}

// Menu do celular: fecha ao escolher um link ou apertar Esc.
const menu = document.querySelector('.menu-movel');
menu?.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu) menu.open = false; });

// Vídeo: o botão grande sobre a capa dá o play; o arquivo só baixa nesse momento.
const quadro = document.querySelector('.video__quadro');
const video = quadro?.querySelector('video');
if (video) {
  video.controls = false; // sem JS os controles nativos continuam disponíveis
  quadro.querySelector('.video__play').addEventListener('click', (e) => {
    video.controls = true;
    video.play();
    e.currentTarget.hidden = true;
  });
}

// Formulário: monta a mensagem e abre o WhatsApp da oficina. Nada é salvo nem enviado para o site.
const formulario = document.querySelector('[data-wa]');
formulario?.addEventListener('submit', (e) => {
  e.preventDefault();
  const dados = new FormData(formulario);
  const campo = (nome) => String(dados.get(nome) ?? '').trim();
  const linhas = [
    'Olá! Vim pelo site da Mecânica Auto Mais.',
    '',
    `Nome: ${campo('nome')}`,
    `Carro: ${campo('carro')}`,
    `Preciso de: ${campo('tipo')}`,
    `Descrição: ${campo('descricao')}`,
  ];
  if (campo('quando')) linhas.push(`Preferência: ${campo('quando')}`);
  if (campo('urgencia')) linhas.push(`Urgência: ${campo('urgencia')}`);
  const link = document.createElement('a');
  link.href = `${formulario.dataset.wa}?text=${encodeURIComponent(linhas.join('\n'))}`;
  link.target = '_blank';
  link.rel = 'noopener';
  link.click();
});
