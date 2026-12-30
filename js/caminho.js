// Diagrama do Empório da Música: mostra a ferramenta usada em cada pergunta de exemplo.
const exemplos = {
  frete: {
    ferramenta: 'calcular_frete',
    pergunta: 'Moro em Campo Grande e minha compra deu R$\u00a0620. Quanto pago de frete?',
    resposta: 'Sai de graça: acima de R$\u00a0500 a entrega é por nossa conta. Chega em 1 a 3 dias úteis.'
  },
  pedido: {
    ferramenta: 'consultar_pedido',
    pergunta: 'Qual o status do pedido 10? Meu telefone é (67)\u00a099999\u20110000.',
    resposta: 'Não localizei um pedido com esses dados. Pode conferir o número e o contato do cadastro?'
  },
  catalogo: {
    ferramenta: 'buscar_produtos',
    pergunta: 'Vocês vendem cordas de violão?',
    resposta: 'Cordas a gente não vende, só instrumentos. Quer ver os violões disponíveis?'
  }
};

const botoes = document.querySelectorAll('[data-exemplo]');
const ferramentas = document.querySelectorAll('[data-ferramenta]');

function mostrar(nome) {
  const exemplo = exemplos[nome];
  document.querySelector('#pergunta').textContent = exemplo.pergunta;
  document.querySelector('#resposta').textContent = exemplo.resposta;
  ferramentas.forEach((item) => item.classList.toggle('ativa', item.dataset.ferramenta === exemplo.ferramenta));
  botoes.forEach((botao) => botao.setAttribute('aria-pressed', String(botao.dataset.exemplo === nome)));
}

botoes.forEach((botao) => botao.addEventListener('click', () => mostrar(botao.dataset.exemplo)));
