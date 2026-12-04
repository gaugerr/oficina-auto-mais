// Destaca o dia de hoje na tabela de horários (fuso de Erechim).
const hoje = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Sao_Paulo' }).format(new Date());
document.querySelector(`[data-dia="${hoje}"]`)?.setAttribute('aria-current', 'date');

// Revela as fotos da galeria quando entram na tela.
const revelar = new IntersectionObserver((itens) => {
  for (const item of itens) {
    if (!item.isIntersecting) continue;
    item.target.classList.add('em');
    revelar.unobserve(item.target);
  }
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('[data-rev]').forEach((el) => revelar.observe(el));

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
