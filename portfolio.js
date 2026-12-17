// Cartões de projetos da landing page: para adicionar, trocar ou tirar um projeto, mexa só na lista PROJETOS.
// O botão "Ver portfólio completo" de todos os cartões leva para o Behance (PORTFOLIO_COMPLETO).
const PORTFOLIO_COMPLETO = 'https://www.behance.net/agenciasuperbr';

// Formato de cada projeto:
// midia: null (espaço vazio) ou uma imagem/vídeo para o computador (pc) e outro para o celular:
//   { tipo: 'imagem', pc: 'IMG/projeto-pc.webp', celular: 'IMG/projeto-celular.webp' }
//   { tipo: 'video',  pc: 'VIDEO/projeto-pc.mp4', celular: 'VIDEO/projeto-celular.mp4' }
// Tamanhos: pc = 2400x1200 (o dobro de largo do que alto); celular = 1080x1080 (quadrado).
// A caixa com as informações fica por cima da parte de baixo da arte: não coloque nada importante ali.
// Se faltar a do celular, ele usa a do pc (aí cortando as laterais).
// Várias imagens se alternando: coloque uma lista entre [ ] e, se quiser, o tempo de cada uma em segundos:
//   { tipo: 'imagem', pc: ['IMG/a.webp', 'IMG/b.webp'], celular: ['IMG/a-cel.webp', 'IMG/b-cel.webp'], troca: 3 }
// A lista pode misturar vídeo (.mp4) e imagem: o vídeo toca do começo ao fim, sem som, e depois passa para o próximo.
// cor: cor de fundo do cartão (opcional; sem ela, fica branco)
// link: para onde o botão "Ver portfólio completo" leva
const PROJETOS = [
  {
    nome: 'CME Construções Modulares Especiais',
    area: { pt: 'Construtora', en: 'Construction company' },
    servicos: [
      { pt: 'Rebranding', en: 'Rebranding' },
      { pt: 'Branding', en: 'Branding' },
      { pt: 'Direção de arte', en: 'Art direction' }
    ],
    midia: {
      tipo: 'imagem',
      pc: [
        'IMG/PORTFÓLIO SITE (Página inicial) SUPER (CME 1).webp',
        'IMG/PORTFÓLIO SITE (Página inicial) SUPER (CME 2).webp'
      ],
      troca: 3 // segundos de cada imagem
    },
    cor: '#5028eb',
    link: PORTFOLIO_COMPLETO
  },
  {
    nome: 'Sabores e Saberes do Curimataú',
    area: { pt: 'Setor Público · Impacto Social', en: 'Public Sector · Social Impact' },
    servicos: [
      { pt: 'Web Design', en: 'Web Design' },
      { pt: 'UI Design', en: 'UI Design' }
    ],
    midia: {
      tipo: 'imagem',
      pc: 'IMG/PORTFÓLIO SITE (Página inicial) SUPER (SSC 1).webp',
      celular: 'IMG/PORTFÓLIO SITE (Página inicial) SUPER (SSC 1 celular).webp'
    },
    cor: '#ffffff',
    link: PORTFOLIO_COMPLETO
  },
  {
    nome: 'Joias DLuz',
    area: { pt: 'Joalheria', en: 'Jewelry' },
    servicos: [
      { pt: 'Rebranding', en: 'Rebranding' },
      { pt: 'Branding', en: 'Branding' },
      { pt: 'Direção de arte', en: 'Art direction' }
    ],
    midia: {
      tipo: 'imagem',
      pc: [
        'IMG/PORTFÓLIO SITE (Página inicial) SUPER (DLuz 1).webp',
        'IMG/PORTFÓLIO SITE (Página inicial) SUPER (DLuz 2).webp',
        'IMG/PORTFÓLIO SITE (Página inicial) SUPER (DLuz 3).webp'
      ],
      troca: 3 // segundos de cada imagem
    },
    cor: '#5028eb',
    link: PORTFOLIO_COMPLETO
  }
];

// O (() => { ... })() mantém os nomes daqui separados dos nomes do script.js
(() => {
  const pilha = document.querySelector('.pf-pilha');
  const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ENCOLHE = 0.05; // quanto o cartão coberto diminui: 0.05 = 5%

  // Cria um elemento com classe e, se houver, com texto traduzido.
  // O idiomas.js (carregado depois deste arquivo) coloca o idioma certo.
  function criar(tag, classe, chave, textos) {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (chave) {
      TRADUCOES.pt[chave] = textos.pt;
      TRADUCOES.en[chave] = textos.en;
      elemento.dataset.i18n = chave;
    }
    return elemento;
  }

  const CELULAR = '(max-width: 768px)'; // mesmo ponto em que o style.css muda o cartão para quadrado

  // Selo "Ver projeto": fica roxo quando a imagem é clara bem onde ele aparece (no pé, no centro).
  // Mede a claridade média desse pedaço da imagem (0 = preto, 255 = branco).
  const CLARO_A_PARTIR_DE = 170;
  function fundoClaro(imagem) {
    try {
      const tela = document.createElement('canvas');
      tela.width = 40; tela.height = 10;
      const ctx = tela.getContext('2d', { willReadFrequently: true });
      const w = imagem.naturalWidth || imagem.videoWidth, h = imagem.naturalHeight || imagem.videoHeight;
      ctx.drawImage(imagem, w * 0.3, h * 0.8, w * 0.4, h * 0.15, 0, 0, 40, 10);
      const px = ctx.getImageData(0, 0, 40, 10).data;
      let soma = 0;
      for (let i = 0; i < px.length; i += 4) soma += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
      return soma / (px.length / 4) > CLARO_A_PARTIR_DE;
    } catch {
      return false; // aberto direto do arquivo (sem Live Server) o navegador não deixa medir: fica branco
    }
  }
  function corDoSelo(caixa) {
    const ativo = caixa.querySelector('.ativa') || caixa.firstElementChild;
    if (!ativo) return;
    const elemento = ativo.tagName === 'VIDEO' ? ativo : ativo.querySelector('img');
    const video = elemento.tagName === 'VIDEO';
    const aplicar = () => {
      const cartao = caixa.closest('.pf-cartao');
      if (!cartao) return;
      const fonte = elemento.currentSrc;
      if (elemento.dataset.medidaDe !== fonte) { // mede uma vez por arquivo (no celular pode ser outro)
        elemento.dataset.medidaDe = fonte;
        elemento.dataset.clara = fundoClaro(elemento);
      }
      cartao.classList.toggle('selo-roxo', elemento.dataset.clara === 'true');
    };
    if (video ? elemento.readyState >= 2 : elemento.complete && elemento.naturalWidth) aplicar();
    else elemento.addEventListener(video ? 'loadeddata' : 'load', aplicar, { once: true });
  }

  const eVideo = arquivo => /\.(mp4|webm|mov)$/i.test(arquivo);

  // Cria um slide: imagem (<picture>, o navegador baixa só a da tela certa) ou vídeo
  function criarSlide(arquivoPc, arquivoCelular, nome, unico) {
    if (eVideo(arquivoPc)) {
      const video = document.createElement('video');
      const telaCelular = matchMedia(CELULAR);
      const escolher = () => {
        const src = encodeURI(telaCelular.matches ? arquivoCelular : arquivoPc);
        if (video.getAttribute('src') !== src) video.src = src;
      };
      escolher();
      telaCelular.addEventListener('change', escolher); // girou a tela ou mudou o tamanho da janela
      video.muted = true; // sem som: assim o navegador deixa tocar sozinho
      video.playsInline = true;
      video.preload = 'none'; // só baixa quando o quadro chega perto da tela (ver abaixo)
      video.loop = unico; // sozinho: repete; num carrossel: toca até o fim e passa para o próximo
      video.setAttribute('aria-label', nome);
      // Deixa o site leve: o vídeo só começa a baixar quando o visitante rola até perto dele,
      // e fica pausado quando sai da tela.
      new IntersectionObserver(([entrada]) => {
        if (entrada.isIntersecting) {
          video.preload = 'auto';
          if (unico && !menosMovimento) video.play().catch(() => {});
        } else if (unico) {
          video.pause();
        }
      }, { rootMargin: '400px 0px' }).observe(video);
      return video;
    }
    const quadro = document.createElement('picture');
    const fonte = document.createElement('source');
    fonte.media = CELULAR;
    fonte.srcset = encodeURI(arquivoCelular); // encodeURI: nomes com espaço funcionam no srcset
    const imagem = document.createElement('img');
    imagem.src = encodeURI(arquivoPc);
    imagem.alt = nome;
    imagem.loading = 'lazy';
    quadro.append(fonte, imagem);
    return quadro;
  }

  function criarMidia(projeto) {
    const caixa = criar('div', 'pf-midia');
    const midia = projeto.midia;
    if (!midia) return caixa;
    const listaPc = [].concat(midia.pc || midia.src); // aceita um nome só ou uma lista [ ]
    const listaCelular = [].concat(midia.celular || []);
    const unico = listaPc.length === 1;
    const slides = listaPc.map((arquivo, n) => criarSlide(arquivo, listaCelular[n] || arquivo, projeto.nome, unico));
    caixa.append(...slides);
    if (unico) return caixa;

    // Mais de um: alternam sozinhos, com uma transição suave.
    // Imagem fica "troca" segundos; vídeo toca do começo ao fim e depois passa para o próximo.
    caixa.classList.add('pf-slides');
    const troca = (midia.troca || 3) * 1000;
    let atual = 0;
    let espera = null;
    function mostrar(n) {
      clearTimeout(espera);
      slides[atual].classList.remove('ativa');
      if (slides[atual].tagName === 'VIDEO') slides[atual].pause();
      atual = n;
      const slide = slides[atual];
      slide.classList.add('ativa');
      corDoSelo(caixa);
      if (menosMovimento) return;
      const proximo = () => mostrar((atual + 1) % slides.length);
      if (slide.tagName === 'VIDEO') {
        slide.currentTime = 0;
        slide.onended = proximo;
        slide.play().catch(() => { espera = setTimeout(proximo, troca); }); // não tocou: segue como imagem
      } else {
        espera = setTimeout(proximo, troca);
      }
    }
    mostrar(0);
    return caixa;
  }

  // Monta os cartões (o idiomas.js, carregado depois, coloca o idioma certo nos textos)
  montar(PROJETOS);

  function montar(projetos) {
  const cartoes = projetos.map((projeto, i) => {
    const cartao = criar('article', 'pf-cartao');
    cartao.style.setProperty('--i', i);
    if (projeto.cor) cartao.style.setProperty('--cor', projeto.cor);

    const info = criar('div', 'pf-info');
    const textos = criar('div');
    const titulo = criar('div', 'pf-titulo');
    const nome = criar('h2', 'pf-nome');
    nome.textContent = projeto.nome;
    titulo.append(nome, criar('span', 'pf-area', `portfolio.area.${i}`, projeto.area));

    const servicos = criar('ul', 'pf-servicos');
    projeto.servicos.forEach((servico, s) => {
      servicos.append(criar('li', '', `portfolio.servico.${i}.${s}`, servico));
    });
    textos.append(titulo, servicos);

    const botao = criar('a', 'btn-cta pf-botao');
    botao.href = projeto.link;
    if (/^https?:/.test(projeto.link)) { botao.target = '_blank'; botao.rel = 'noopener'; } // site de fora: abre em nova aba
    botao.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5"/></svg>';
    botao.append(criar('span', '', 'portfolio.botao', { pt: TRADUCOES.pt['portfolio.botao'], en: TRADUCOES.en['portfolio.botao'] }));

    info.append(textos, botao);

    // Selo "Ver projeto" no pé da imagem: aparece enquanto a caixa está escondida (só enfeite; o link de verdade é o botão da caixa)
    const selo = criar('span', 'pf-selo');
    selo.setAttribute('aria-hidden', 'true');
    selo.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5"/></svg>';
    selo.append(criar('span', '', 'portfolio.ver', { pt: 'Ver projeto', en: 'View project' }));

    const midia = criarMidia(projeto);
    cartao.append(midia, selo, info);
    corDoSelo(midia);
    pilha.append(cartao);
    return cartao;
  });

  if (menosMovimento) return; // sem encolher nem escurecer: os cartões só aparecem em sequência

  // Encolhe e escurece cada cartão conforme o próximo sobe por cima dele
  let topos = [];
  function medir() {
    topos = cartoes.map(cartao => parseFloat(getComputedStyle(cartao).top));
    atualizar();
  }

  function atualizar() {
    if (!topos.length) return; // ainda não mediu (o portfólio está longe da tela)
    cartoes.forEach((cartao, i) => {
      const proximo = cartoes[i + 1];
      if (!proximo) return;
      const falta = proximo.getBoundingClientRect().top - topos[i]; // o quanto o próximo ainda precisa subir
      const p = Math.min(1, Math.max(0, 1 - falta / cartao.offsetHeight)); // 0 = livre, 1 = coberto
      cartao.style.transform = `scale(${1 - ENCOLHE * p})`;
      cartao.style.setProperty('--p', p.toFixed(3));
    });
  }

  // requestAnimationFrame: atualiza no máximo uma vez por quadro, para a rolagem continuar leve
  let agendado = false;
  window.addEventListener('scroll', () => {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(() => { agendado = false; atualizar(); });
  }, { passive: true });
  window.addEventListener('resize', () => { if (topos.length) medir(); });
  // Só mede quando o portfólio chega perto da tela: medir logo ao abrir obrigava o navegador
  // a calcular a página inteira antes de mostrar o topo (deixava o carregamento lento)
  new IntersectionObserver((entradas, observador) => {
    if (!entradas[0].isIntersecting) return;
    observador.disconnect();
    medir();
  }, { rootMargin: '100% 0px' }).observe(pilha);
  } // fim do montar
})();
