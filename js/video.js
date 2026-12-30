// Vídeos de demonstração: tocam quando aparecem na tela e têm um botão de pausa.
// Quem prefere menos movimento vê a imagem parada e decide se quer assistir.
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('[data-video]').forEach((video) => {
  let pausadoPelaPessoa = semMovimento;
  const botao = document.createElement('button');

  botao.type = 'button';
  botao.className = 'vitrine__controle';
  video.controls = false;
  video.after(botao);

  const atualizar = () => { botao.textContent = video.paused ? 'Assistir' : 'Pausar'; };
  const tocar = () => video.play().catch(() => {});

  botao.addEventListener('click', () => {
    pausadoPelaPessoa = !video.paused;
    if (video.paused) tocar(); else video.pause();
  });
  video.addEventListener('play', atualizar);
  video.addEventListener('pause', atualizar);
  atualizar();

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([item]) => {
      if (!item.isIntersecting) video.pause();
      else if (!pausadoPelaPessoa) tocar();
    }, { threshold: 0.5 }).observe(video);
  }
});
