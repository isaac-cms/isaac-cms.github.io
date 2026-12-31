// O conteúdo aparece aos poucos: título digitado, foto que clareia e blocos que surgem na rolagem.
{
  const raiz = document.documentElement;
  const todos = (seletor) => [...document.querySelectorAll(seletor)];
  const marcar = (seletor, tipo, intervalo = 0) => todos(seletor).forEach((item) => {
    item.dataset.r = tipo;
    const irmaos = [...item.parentElement.children].filter((irmao) => irmao.matches(seletor));
    item.style.setProperty('--d', `${irmaos.indexOf(item) * intervalo}s`);
  });

  marcar('.menu > a', 'menu', 0.04);
  marcar('.projeto__topo > *', 'bloco');
  marcar('.caminho', 'bloco');
  marcar('.etapas > li', 'etapa', 0.22);
  marcar('.destaques > div', 'bloco');
  marcar('main > .secao > .acoes', 'bloco');
  marcar('.vitrine__texto', 'bloco');
  marcar('.vitrine__imagem, .vitrine__telas, .vitrine__video', 'imagem');
  marcar('.sobre > div', 'bloco');
  marcar('.ficha', 'bloco');
  marcar('.conhecimentos', 'bloco');
  marcar('.contato > *', 'bloco');
  marcar('.abertura__mensagem > p, .abertura__mensagem > .acoes', 'abertura', 0);

  // Cada letra já ocupa o seu lugar, então nada se mexe enquanto o título é digitado.
  const titulo = document.querySelector('.abertura h1');
  titulo.setAttribute('aria-label', titulo.textContent);
  const partes = titulo.textContent.split(/(\s+|-)/).filter(Boolean);
  titulo.replaceChildren(...partes.map((parte) => {
    if (/^\s+$/.test(parte)) return document.createTextNode(' ');
    const palavra = document.createElement('span');
    palavra.className = 'palavra';
    palavra.ariaHidden = 'true';
    palavra.append(...[...parte].map((l) => Object.assign(document.createElement('span'), { className: 'letra', textContent: l })));
    return palavra;
  }));
  const letras = [...titulo.querySelectorAll('.letra')];

  const alvos = todos('[data-r]:not([data-r="menu"]):not([data-r="abertura"])');
  const vigia = new IntersectionObserver((itens) => itens.forEach((item) => {
    if (!item.isIntersecting && item.boundingClientRect.top > 0) return;
    // O fim da página não rola mais, então o contato inteiro aparece de uma vez.
    const grupo = item.target.closest('.contato')?.children ?? [item.target];
    [...grupo].forEach((bloco) => {
      bloco.classList.add('on');
      vigia.unobserve(bloco);
    });
  }), { rootMargin: '0px 0px -4% 0px', threshold: 0.01 });

  const comecar = () => {
    raiz.classList.add('anima');
    raiz.classList.remove('espera');
    void raiz.offsetHeight;

    todos('[data-r="menu"]').forEach((item) => item.classList.add('on'));
    setTimeout(() => raiz.classList.add('foto'), 60);
    letras.forEach((letra, i) => setTimeout(() => {
      letras[i - 1]?.classList.remove('cursor');
      letra.classList.add('on', 'cursor');
    }, 150 + i * 18));
    const fim = 150 + letras.length * 18;
    todos('[data-r="abertura"]').forEach((item, i) => setTimeout(() => item.classList.add('on'), 350 + i * 120));
    setTimeout(() => raiz.classList.add('pronto'), fim);
    alvos.forEach((item) => vigia.observe(item));
  };

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) comecar();
  raiz.classList.remove('espera');
}
