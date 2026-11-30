// Etapas da seção de Processos: para mudar um texto ou a ordem, mexa só nesta lista. O número (01, 02...) é automático.
// icone: lupa, alvo, seta, foguete ou grafico. Use &amp; no lugar de & nos títulos.
const ETAPAS = [
  {
    icone: 'lupa',
    titulo: { pt: 'Diagnóstico &amp; imersão', en: 'Diagnosis &amp; immersion' },
    texto: {
      pt: 'Conhecemos seu negócio, entendemos seus desafios, identificamos oportunidades e analisamos o cenário atual da sua marca.',
      en: 'We get to know your business, understand your challenges, identify opportunities and analyze your brand’s current landscape.'
    }
  },
  {
    icone: 'alvo',
    titulo: { pt: 'Estratégia &amp; planejamento', en: 'Strategy &amp; planning' },
    texto: {
      pt: 'Definimos objetivos, posicionamento, público, canais e ações estratégicas para construir um plano alinhado às necessidades do seu negócio.',
      en: 'We define goals, positioning, audience, channels and strategic actions to build a plan aligned with your business needs.'
    }
  },
  {
    icone: 'seta',
    titulo: { pt: 'Criação &amp; estruturação', en: 'Creation &amp; structuring' },
    texto: {
      pt: 'Desenvolvemos os elementos que dão vida à estratégia: identidade, conteúdos, campanhas, sites e demais soluções necessárias.',
      en: 'We develop the elements that bring the strategy to life: identity, content, campaigns, websites and any other solutions needed.'
    }
  },
  {
    icone: 'foguete',
    titulo: { pt: 'Execução &amp; ativação', en: 'Execution &amp; activation' },
    texto: {
      pt: 'Colocamos o planejamento em prática, ativamos os canais de comunicação, publicamos conteúdos e lançamos campanhas. É hora de entrar em campo.',
      en: 'We put the plan into practice, activate communication channels, publish content and launch campaigns. It’s time to get in the game.'
    }
  },
  {
    icone: 'grafico',
    titulo: { pt: 'Monitoramento &amp; otimização', en: 'Monitoring &amp; optimization' },
    texto: {
      pt: 'Acompanhamos indicadores, analisamos resultados e identificamos oportunidades de melhoria para evoluir continuamente a operação.',
      en: 'We track indicators, analyze results and identify opportunities for improvement to keep evolving the operation.'
    }
  }
];

// O (() => { ... })() mantém os nomes daqui separados dos nomes do script.js
(() => {
  // Desenho dos ícones, em traço
  const ICONES = {
    lupa: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    alvo: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    seta: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    foguete: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    grafico: '<path d="M3 3v18h18"/><path d="M8 17v-3"/><path d="M13 17V9"/><path d="M18 17V5"/>'
  };

  // Os textos entram na lista de traduções, e o idiomas.js (carregado depois deste arquivo) coloca o idioma certo
  function textoTraduzido(tag, chave, textos) {
    TRADUCOES.pt[chave] = textos.pt;
    TRADUCOES.en[chave] = textos.en;
    const elemento = document.createElement(tag);
    elemento.dataset.i18n = chave;
    return elemento;
  }

  // Cria os cartões das ETAPAS numa lista vazia (a da home). Listas que já vêm com os cartões
  // escritos no HTML (como a da página Contato) ficam como estão e só ganham o efeito de baralho.
  function criarCartoes(lista) {
    ETAPAS.forEach((etapa, i) => {
    const cartao = document.createElement('li');
    cartao.className = 'pc-cartao';

    const icone = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icone.setAttribute('class', 'pc-icone');
    icone.setAttribute('viewBox', '0 0 24 24');
    icone.setAttribute('aria-hidden', 'true');
    icone.innerHTML = ICONES[etapa.icone];

    const titulo = document.createElement('div');
    titulo.className = 'pc-titulo';
    const numero = document.createElement('span');
    numero.className = 'pc-numero';
    numero.textContent = String(i + 1).padStart(2, '0');
    titulo.append(textoTraduzido('h3', `processos.etapa.${i}`, etapa.titulo), numero);

    cartao.append(icone, titulo, textoTraduzido('p', `processos.descricao.${i}`, etapa.texto));
    lista.append(cartao);
    });
  }

  // Baralho: os cartões começam empilhados atrás do primeiro e, conforme a página rola,
  // cada um desce do monte até o seu lugar na lista. Vale para todas as listas .pc-lista da página.
  const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches; // sem movimento: a lista já aparece aberta

  document.querySelectorAll('.pc-lista').forEach(lista => {
    if (!lista.children.length) criarCartoes(lista);
    if (!menosMovimento) aplicarBaralho(lista);
  });

  function aplicarBaralho(lista) {
  const cartoes = [...lista.children];
  lista.classList.add('pc-baralho'); // o style.css usa para saber que esta lista tem o efeito
  cartoes.forEach((cartao, i) => { cartao.style.zIndex = cartoes.length - i; }); // o primeiro fica na frente do monte

  const DEGRAU = 10;            // quanto cada cartão do monte aparece embaixo do anterior, em pixels
  const ENCOLHE = 0.04;         // quanto cada cartão do monte é menor que o da frente: 0.04 = 4%
  const INICIO = 0.6;           // começa a abrir quando a lista chega a 60% da altura da tela (0 = topo, 1 = pé da tela)
  const ROLAGEM_MINIMA = 300;   // mínimo de rolagem, em pixels, para abrir tudo (evita abrir rápido demais em telas altas)

  const SOBREPOSICAO = 0.65;    // quanto as descidas se sobrepõem: 0 = um cartão só sai depois do outro chegar, 1 = todos juntos
  const INERCIA = 0.1;          // quanto o cartão anda por quadro em direção ao lugar certo: menor = mais macio e mais lento

  const suave = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // começa e termina bem devagar
  const limitar = t => Math.min(1, Math.max(0, t)); // mantém o número entre 0 e 1

  const atual = cartoes.map(() => 1); // onde cada cartão está agora: 1 = no monte, 0 = no lugar
  let rodando = false;

  // Para onde cada cartão deveria ir, conforme a rolagem
  function calcularAlvos() {
    const telaAltura = window.innerHeight;
    const caixa = lista.getBoundingClientRect();
    const comeco = telaAltura * INICIO;
    // termina quando o último cartão chega ao pé da tela
    const fim = Math.min(comeco - ROLAGEM_MINIMA, telaAltura * 0.95 - caixa.height);
    const p = limitar((comeco - caixa.top) / (comeco - fim)); // 0 = monte fechado, 1 = lista aberta

    const ultimo = cartoes.length - 1;
    const espaco = 1 - SOBREPOSICAO; // parte da rolagem entre a saída de um cartão e a do próximo
    const duracao = 1 / (1 + (ultimo - 1) * espaco); // cada cartão leva este pedaço da rolagem para descer
    return cartoes.map((_, i) => {
      if (i === 0) return 0; // o primeiro já está no lugar
      const saida = (i - 1) * espaco * duracao; // cada cartão sai do monte um pouco depois do anterior
      return 1 - suave(limitar((p - saida) / duracao));
    });
  }

  function desenhar() {
    const primeiro = cartoes[0];
    const baseDoMonte = primeiro.offsetTop + primeiro.offsetHeight;
    cartoes.forEach((cartao, i) => {
      if (i === 0) return;
      const noMonte = atual[i];
      const subir = baseDoMonte + i * DEGRAU - (cartao.offsetTop + cartao.offsetHeight);
      cartao.style.transform = `translate3d(0, ${(subir * noMonte).toFixed(2)}px, 0) scale(${1 - i * ENCOLHE * noMonte})`;
      cartao.style.setProperty('--monte', noMonte.toFixed(3)); // o style.css usa para esconder o texto enquanto está no monte
    });
    // Quando o último cartão chega ao lugar, a lista fica "aberta" (o style.css mostra o que vem logo depois dela,
    // como o prazo de resposta da página Contato). Se a pessoa rolar para cima e o baralho fechar, volta a esconder.
    lista.classList.toggle('pc-aberta', atual[atual.length - 1] < 0.05);
  }

  // A cada quadro, cada cartão anda um pedaço do caminho até o alvo. Assim, mesmo quando a
  // rodinha do mouse pula de uma vez, o cartão desliza em vez de saltar. Para sozinho ao chegar.
  function animar() {
    const alvos = calcularAlvos();
    let andando = false;
    atual.forEach((valor, i) => {
      const diferenca = alvos[i] - valor;
      if (Math.abs(diferenca) < 0.0005) atual[i] = alvos[i];
      else { atual[i] = valor + diferenca * INERCIA; andando = true; }
    });
    desenhar();
    if (andando) requestAnimationFrame(animar);
    else rodando = false;
  }

  function comecar() {
    if (rodando) return;
    rodando = true;
    requestAnimationFrame(animar);
  }

  // Só começa quando a lista chega perto da tela: medir logo ao abrir obrigava o navegador
  // a calcular a página inteira antes de mostrar o topo (deixava o carregamento lento)
  new IntersectionObserver((entradas, observador) => {
    if (!entradas[0].isIntersecting) return;
    observador.disconnect();
    calcularAlvos().forEach((alvo, i) => { atual[i] = alvo; }); // já começa na posição certa
    desenhar();
    window.addEventListener('scroll', comecar, { passive: true });
    new ResizeObserver(comecar).observe(lista); // tela mudou de tamanho ou o idioma mudou o tamanho dos textos
  }, { rootMargin: '100% 0px' }).observe(lista);
  }
})();
