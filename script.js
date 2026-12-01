// Este arquivo é usado na home (index.html) e na página Sobre (sobre.html).
// As partes que só existem na home conferem antes se o elemento está na página (os "if"),
// para não dar erro na Sobre.
const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Botão do WhatsApp fica preto quando está sobre o painel roxo ou o rodapé
const whats = document.querySelector('.whats');

function checarFundoWhats() {
  if (!whats) return;
  const r = whats.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const sobreRoxo = document.elementsFromPoint(x, y)
    .some(el => el.classList.contains('roxo') || el.classList.contains('rodape'));
  whats.classList.toggle('whats-preto', sobreRoxo);
}

// Durante a animação do carrossel, confere a cada quadro
function acompanhar(ms = 800) {
  const fim = performance.now() + ms;
  (function loop() {
    checarFundoWhats();
    if (performance.now() < fim) requestAnimationFrame(loop);
  })();
}

window.addEventListener('scroll', checarFundoWhats, { passive: true });
window.addEventListener('resize', checarFundoWhats);
// a primeira conferência espera a página terminar de carregar (medir antes atrasava a abertura)
window.addEventListener('load', () => requestAnimationFrame(checarFundoWhats));

// Carrossel infinito (só na home): os painéis ficam lado a lado e as setas deslizam entre eles.
// Uma cópia do último painel vai antes do primeiro, e uma cópia do primeiro vai depois do último.
const trilho = document.querySelector('.trilho');

if (trilho) {
  const paineis = [...trilho.children];
  const total = paineis.length;
  let atual = 0;
  let animando = false;

  function criarCopia(painel) {
    const copia = painel.cloneNode(true);
    copia.removeAttribute('id');
    copia.setAttribute('aria-hidden', 'true');
    copia.querySelectorAll('.seta').forEach(b => b.tabIndex = -1);
    return copia;
  }
  trilho.prepend(criarCopia(paineis[total - 1]));
  trilho.append(criarCopia(paineis[0]));

  // O "+ 1" existe porque a cópia do último painel ocupa a primeira posição do trilho
  function posicionar(animar) {
    trilho.style.transition = animar ? '' : 'none';
    trilho.style.transform = `translateX(-${(atual + 1) * 100}%)`;
    if (!animar) {
      trilho.offsetWidth; // faz o navegador aplicar a posição antes de religar a animação
      trilho.style.transition = '';
    }
  }

  // Se parou numa cópia, pula sem animação para o painel verdadeiro (é idêntico, então não se vê)
  function ajustarCopia() {
    animando = false;
    if (atual >= total) atual = 0;
    else if (atual < 0) atual = total - 1;
    else return;
    posicionar(false);
  }

  function ir(i) {
    if (animando) return; // ignora cliques enquanto o painel ainda está deslizando
    atual = i;
    posicionar(true);
    // Quem pede "menos movimento" no sistema não tem animação, então ajusta na hora
    if (parseFloat(getComputedStyle(trilho).transitionDuration) > 0) animando = true;
    else ajustarCopia();
  }

  trilho.addEventListener('transitionend', e => {
    // A checagem é necessária porque o efeito de hover das setas também dispara este evento
    if (e.target === trilho && e.propertyName === 'transform') ajustarCopia();
  });

  posicionar(false);

  document.querySelectorAll('.seta').forEach(btn =>
    btn.addEventListener('click', () => ir(atual + Number(btn.dataset.dir)))
  );

  // Teclado e arrastar no celular
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') ir(atual + 1);
    if (e.key === 'ArrowLeft') ir(atual - 1);
  });
  let x0 = null;
  trilho.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  trilho.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) ir(atual + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  // O botão do WhatsApp confere o fundo enquanto o carrossel desliza
  document.querySelectorAll('.seta').forEach(b => b.addEventListener('click', () => acompanhar()));
  document.addEventListener('keydown', () => acompanhar());
  trilho.addEventListener('touchend', () => acompanhar());

  // Troca automática do carrossel
  const TEMPO_AUTOMATICO = 5000; // tempo em milissegundos: 5000 = 5 segundos
  const carrossel = document.querySelector('.carrossel');
  let timerAutomatico = null;
  let mouseSobre = false;
  // o carrossel só troca sozinho quando está na tela (longe dela, trocar só gastava processamento)
  let carrosselNaTela = false;
  new IntersectionObserver(es => { carrosselNaTela = es[0].isIntersecting; }).observe(carrossel);

  // Zera a contagem e começa de novo, a não ser que o mouse esteja em cima do carrossel
  function iniciarAutomatico() {
    clearInterval(timerAutomatico);
    if (menosMovimento || mouseSobre) return;
    timerAutomatico = setInterval(() => {
      if (document.hidden || !carrosselNaTela) return; // não troca com a aba em segundo plano nem fora da tela
      ir(atual + 1);
      acompanhar();
    }, TEMPO_AUTOMATICO);
  }

  // Mouse em cima: pausa. Mouse saiu: volta a contar. (Só vale para mouse, não para toque.)
  carrossel.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse') return;
    mouseSobre = true;
    clearInterval(timerAutomatico);
  });
  carrossel.addEventListener('pointerleave', e => {
    if (e.pointerType !== 'mouse') return;
    mouseSobre = false;
    iniciarAutomatico();
  });

  // Mexeu no teclado ou arrastou no celular: a contagem recomeça do zero
  document.addEventListener('keydown', iniciarAutomatico);
  trilho.addEventListener('touchend', iniciarAutomatico);

  iniciarAutomatico();
}

// Ondas do fundo do hero: distorce a imagem HERO.webp em tempo real, como um líquido.
// Se algo impedir a animação, o canvas fica invisível e a imagem parada do CSS aparece.
const ONDAS_VELOCIDADE = 0.5;     // maior = mais rápido
const ONDAS_INTENSIDADE = 0.018;  // maior = ondas mais fortes (0 = imagem parada)

function iniciarOndas(canvas) {
  if (menosMovimento) return; // quem pede "menos movimento" no sistema vê a imagem parada

  // failIfMajorPerformanceCaveat: em computador sem aceleração da placa de vídeo, o navegador desenharia as ondas
  // no processador, o que trava a página inteira. Nesse caso ele não entrega o WebGL e fica a imagem parada do CSS.
  const gl = canvas.getContext('webgl', { alpha: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return;

  // Este trecho roda na placa de vídeo. Para cada ponto da tela, ele calcula
  // de qual ponto da imagem pegar a cor, com um desvio que muda com o tempo.
  const codigoVertices = `
    attribute vec2 pos;
    void main() { gl_Position = vec4(pos, 0.0, 1.0); }
  `;
  const codigoCores = `
    precision highp float;
    uniform sampler2D imagem;
    uniform vec2 tamanhoTela;
    uniform vec2 tamanhoImagem;
    uniform float tempo;
    uniform float intensidade;

    void main() {
      // Mesmo enquadramento do CSS: "center top / cover"
      float escala = max(tamanhoTela.x / tamanhoImagem.x, tamanhoTela.y / tamanhoImagem.y);
      vec2 tamanho = tamanhoImagem * escala;
      vec2 ponto = vec2(gl_FragCoord.x, tamanhoTela.y - gl_FragCoord.y);
      vec2 uv = vec2((ponto.x - (tamanhoTela.x - tamanho.x) / 2.0) / tamanho.x, ponto.y / tamanho.y);

      // Soma de ondas com direções e ritmos diferentes, para não parecer repetitivo
      vec2 q = uv * vec2(tamanhoImagem.x / tamanhoImagem.y, 1.0);
      vec2 desvio = vec2(
        sin(q.y * 5.0 + tempo) + 0.5 * sin((q.x + q.y) * 8.5 - tempo * 0.7),
        sin(q.x * 4.0 + tempo * 0.8) + 0.5 * sin((q.x - q.y) * 7.0 + tempo * 0.6)
      );

      // Perto da borda de cima o desvio diminui, para não abrir um vão no topo da imagem
      float bordaTopo = smoothstep(0.0, 0.08, uv.y);
      gl_FragColor = texture2D(imagem, uv + desvio * intensidade * bordaTopo);
    }
  `;

  function compilar(tipo, codigo) {
    const shader = gl.createShader(tipo);
    gl.shaderSource(shader, codigo);
    gl.compileShader(shader);
    return shader;
  }
  const programa = gl.createProgram();
  gl.attachShader(programa, compilar(gl.VERTEX_SHADER, codigoVertices));
  gl.attachShader(programa, compilar(gl.FRAGMENT_SHADER, codigoCores));
  gl.linkProgram(programa);
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return;
  gl.useProgram(programa);

  // Um retângulo que cobre o canvas inteiro
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(programa, 'pos');
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

  const tamanhoTela = gl.getUniformLocation(programa, 'tamanhoTela');
  const tamanhoImagem = gl.getUniformLocation(programa, 'tamanhoImagem');
  const tempo = gl.getUniformLocation(programa, 'tempo');
  gl.uniform1f(gl.getUniformLocation(programa, 'intensidade'), ONDAS_INTENSIDADE);

  function desenhar() {
    gl.uniform1f(tempo, performance.now() / 1000 * ONDAS_VELOCIDADE);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // Acompanha o tamanho do hero. O limite de 1.5 evita pesar em telas de alta densidade.
  // O canvas tem um limite de pontos: no celular e tablet (até 1024px), ONDAS_PONTOS_CELULAR; no computador,
  // ONDAS_PONTOS_COMPUTADOR (antes não tinha limite, e na landing page o fundo de baixo ficou com ~10.000px
  // de altura: eram milhões de pontos redesenhados a cada quadro, o que travava a página).
  // Celular e tablet (até 1024px): o canvas tem no máximo ONDAS_PONTOS_CELULAR pontos. Nas páginas compridas
  // ele cobre a seção inteira (milhares de pixels de altura) e redesenhar tudo a cada quadro pesava muito
  // no celular. As ondas são suaves e ficam bem apagadas, então a resolução menor não aparece:
  // o navegador estica o canvas para o tamanho da seção. No computador nada muda.
  const ONDAS_PONTOS_CELULAR = 500000;
  const ONDAS_PONTOS_COMPUTADOR = 1500000;
  const telaPequena = matchMedia('(max-width: 1024px)');
  function ajustarTamanho() {
    let densidade = Math.min(devicePixelRatio, 1.5);
    const area = canvas.clientWidth * canvas.clientHeight;
    const limite = telaPequena.matches ? ONDAS_PONTOS_CELULAR : ONDAS_PONTOS_COMPUTADOR;
    if (area * densidade * densidade > limite) densidade = Math.sqrt(limite / area);
    canvas.width = Math.round(canvas.clientWidth * densidade);
    canvas.height = Math.round(canvas.clientHeight * densidade);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(tamanhoTela, canvas.width, canvas.height);
    desenhar();
  }

  // Só anima enquanto o hero está visível na tela
  let visivel = true;
  function animar() {
    if (visivel) desenhar();
    requestAnimationFrame(animar);
  }

  // Se a placa de vídeo falhar depois de começar, volta para a imagem parada
  canvas.addEventListener('webglcontextlost', () => canvas.classList.remove('pronto'));

  const imagem = new Image();
  imagem.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imagem);
    } catch {
      return; // ex.: página aberta direto do arquivo, sem o Live Server
    }
    gl.uniform2f(tamanhoImagem, imagem.naturalWidth, imagem.naturalHeight);

    new ResizeObserver(ajustarTamanho).observe(canvas);
    new IntersectionObserver(es => { visivel = es[0].isIntersecting; }).observe(canvas);
    ajustarTamanho();
    canvas.classList.add('pronto');
    animar();
  };
  imagem.src = 'IMG/HERO.webp';
}
// hero: liga na hora. Fundo das seções de baixo: só liga quando chega perto da tela
// (ligar as duas ao abrir a página atrasava o carregamento, principalmente no celular)
document.querySelectorAll('.hero-ondas').forEach(canvas => {
  if (canvas.closest('.hero')) return iniciarOndas(canvas);
  new IntersectionObserver((entradas, observador) => {
    if (!entradas[0].isIntersecting) return;
    observador.disconnect();
    iniciarOndas(canvas);
  }, { rootMargin: '50% 0px' }).observe(canvas);
});

// Cometas do fundo: cada um percorre um trecho de curva, some e volta em outra rota sorteada.
const COMETA_VELOCIDADE = 380;       // velocidade média, em pixels por segundo: maior = mais rápido
const COMETA_CURVA = [0.2, 0.45];    // tamanho da curva, de pequena a grande (proporcional à área)
const COMETA_TRECHO = [180, 300];    // quanto da volta ele percorre, em graus (360 = volta inteira)
const COMETA_PAUSA = [300, 1800];    // espera entre uma passagem e outra, em milissegundos

// Sorteia um número entre o primeiro e o segundo valor da lista
function sortear([minimo, maximo]) {
  return minimo + Math.random() * (maximo - minimo);
}

function passarCometa(cometa) {
  const area = cometa.parentElement;
  const largura = area.clientWidth;
  const altura = area.clientHeight;

  // Sorteia a rota: onde fica o centro da curva, o tamanho dela, de onde sai e para que lado vai
  const raio = sortear(COMETA_CURVA) * Math.sqrt(largura * altura);
  const inicio = Math.random() * 360;
  const trecho = sortear(COMETA_TRECHO);
  const sentido = Math.random() < 0.5 ? 1 : -1;
  const percurso = raio * trecho * Math.PI / 180; // comprimento do caminho, em pixels
  const velocidade = COMETA_VELOCIDADE * sortear([0.75, 1.25]);

  cometa.style.left = `${sortear([0.1, 0.9]) * largura}px`;
  cometa.style.top = `${sortear([0.1, 0.9]) * altura}px`;
  cometa.style.setProperty('--raio', `${raio}px`);
  cometa.classList.toggle('inverso', sentido < 0);

  // fora da tela: não anima, só confere de novo daqui a pouco (economiza processamento)
  if (cometa.closest('.fora-da-tela')) { setTimeout(() => passarCometa(cometa), 1000); return; }

  // Aparece aos poucos, faz o trecho e some aos poucos, para a troca de rota não dar um salto
  const passagem = cometa.animate([
    { transform: `rotate(${inicio}deg)`, opacity: 0, offset: 0 },
    { opacity: 1, offset: 0.15 },
    { opacity: 1, offset: 0.8 },
    { transform: `rotate(${inicio + trecho * sentido}deg)`, opacity: 0, offset: 1 }
  ], { duration: percurso / velocidade * 1000 });

  passagem.onfinish = () => setTimeout(() => passarCometa(cometa), sortear(COMETA_PAUSA));
}

// Animações que se repetem sem parar (anel do raio, faixas de logos, pulsos, efeito de seleção) ficam pausadas
// enquanto a seção delas está fora da tela. Sem isso o navegador recalculava a página inteira a cada quadro,
// o que deixava o site pesado. O style.css pausa tudo dentro de .fora-da-tela.
const observadorDeSecoes = new IntersectionObserver(entradas => {
  entradas.forEach(e => e.target.classList.toggle('fora-da-tela', !e.isIntersecting));
}, { rootMargin: '200px 0px' });
document.querySelectorAll('main > *, main section, .rodape').forEach(secao => observadorDeSecoes.observe(secao));

function iniciarCometas() {
  if (menosMovimento) return; // quem pede "menos movimento" no sistema vê um cometa parado
  document.querySelectorAll('.cometa').forEach((cometa, i) => {
    cometa.style.opacity = 0; // fica invisível entre uma passagem e outra
    setTimeout(() => passarCometa(cometa), i * 2000); // um cometa sai um pouco depois do outro
  });
}
iniciarCometas();

// Faixas inclinadas (home e Soluções): as cópias enchem a tela e deixam a passagem sem emendas.
// Elas mantêm o data-i18n, então também mudam junto com o idioma. Vale para todas as faixas da página
// (a Soluções tem duas: a das especialidades no topo e a de números na chamada final).
const FAIXA_COPIAS = 5; // o suficiente para cobrir até telas bem largas

document.querySelectorAll('.faixa-grupo').forEach(grupoFaixa => {
  for (let i = 0; i < FAIXA_COPIAS; i++) {
    const copia = grupoFaixa.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true'); // leitores de tela leem os textos só uma vez
    grupoFaixa.parentElement.append(copia);
  }
});

// Logos dos clientes (só na home): as cópias enchem a tela e deixam a passagem sem emendas
const grupoClientes = document.querySelector('.clientes-grupo');
if (grupoClientes) {
  for (let i = 0; i < 5; i++) {
    const copia = grupoClientes.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    copia.querySelectorAll('img').forEach(img => img.alt = '');
    grupoClientes.parentElement.append(copia);
  }
}

// Menu de 3 tracinhos (celular): abre e fecha o painel de links.
// No celular o painel cobre a tela abaixo do topo (style.css, "mobile: menu"): a página de trás fica travada
// enquanto ele está aberto, e no fim do painel aparece o botão do WhatsApp (criado aqui).
// Fecha com ESC, ao tocar num link ou ao tocar fora; ao fechar com ESC o foco volta para o botão.
const botaoMenu = document.querySelector('.menu-botao');
const listaMenu = document.querySelector('.menu');

if (botaoMenu && listaMenu) {
  // botão do WhatsApp no fim do painel (o mesmo número do botão flutuante)
  const whatsFlutuante = document.querySelector('.whats');
  if (whatsFlutuante && !listaMenu.querySelector('.menu-whats')) {
    const caixa = document.createElement('div');
    caixa.className = 'menu-whats';
    const link = document.createElement('a');
    link.className = 'btn-cta';
    link.href = whatsFlutuante.getAttribute('href');
    link.target = '_blank';
    link.rel = 'noopener';
    const texto = document.createElement('span');
    texto.className = 'btn-cta-texto';
    texto.dataset.i18n = 'contato.whats.botao'; // "Conversar pelo WhatsApp", troca junto com o idioma
    const idioma = typeof idiomaAtual !== 'undefined' && idiomaAtual ? idiomaAtual : 'pt';
    texto.textContent = (typeof TRADUCOES !== 'undefined' && TRADUCOES[idioma]?.['contato.whats.botao']) || 'Conversar pelo WhatsApp';
    link.append(texto);
    caixa.append(link);
    listaMenu.append(caixa);
  }

  const celular = matchMedia('(max-width: 768px)');
  function abrirOuFecharMenu(abrir) {
    listaMenu.classList.toggle('aberto', abrir);
    botaoMenu.setAttribute('aria-expanded', abrir);
    // trava a rolagem da página de trás só no celular, onde o painel cobre a tela
    document.documentElement.classList.toggle('menu-travado', abrir && celular.matches);
    if (abrir) listaMenu.querySelector('a')?.focus({ preventScroll: true });
  }
  botaoMenu.addEventListener('click', () => abrirOuFecharMenu(!listaMenu.classList.contains('aberto')));
  listaMenu.addEventListener('click', e => {
    if (e.target.closest('a')) abrirOuFecharMenu(false); // escolheu um link
  });
  document.addEventListener('click', e => {
    if (listaMenu.classList.contains('aberto') && !e.target.closest('.menu, .menu-botao')) abrirOuFecharMenu(false); // tocou fora
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && listaMenu.classList.contains('aberto')) {
      abrirOuFecharMenu(false);
      botaoMenu.focus();
    }
  });
  // girou o celular ou aumentou a janela com o menu aberto: fecha, para não ficar travado
  celular.addEventListener('change', () => abrirOuFecharMenu(false));
}

// Seleção do título do sobre da home: quando o texto quebra em duas linhas, a caixa ocuparia a coluna inteira.
// Aqui a largura é ajustada à linha mais comprida, para a seleção terminar junto com o texto.
const tituloSobre = document.querySelector('.sobre h2');

function ajustarSelecaoSobre() {
  const trecho = tituloSobre.querySelector('span');
  trecho.style.width = '';
  const faixa = document.createRange();
  faixa.selectNodeContents(trecho);
  const fimDoTexto = Math.max(...[...faixa.getClientRects()].map(linha => linha.right));
  const folga = parseFloat(getComputedStyle(trecho).paddingRight);
  trecho.style.width = `${Math.ceil(fimDoTexto - trecho.getBoundingClientRect().left + folga)}px`;
}
if (tituloSobre) {
  new ResizeObserver(ajustarSelecaoSobre).observe(tituloSobre); // tela mudou de tamanho
  new MutationObserver(ajustarSelecaoSobre).observe(tituloSobre, { childList: true }); // idioma mudou
  document.fonts.ready.then(ajustarSelecaoSobre); // fonte terminou de carregar
}

// Soluções subindo por cima do hero e do sobre (só na home): a área só fica presa depois de mostrar o sobre até o fim.
const areaFixa = document.querySelector('.luz-area');

function ajustarAreaFixa() {
  areaFixa.style.top = `${Math.min(0, window.innerHeight - areaFixa.offsetHeight)}px`;
}

if (areaFixa) {
  new ResizeObserver(ajustarAreaFixa).observe(areaFixa);
  window.addEventListener('resize', ajustarAreaFixa);
  ajustarAreaFixa();

  // Com a área presa, o navegador erra a conta dos links para o Início e o Sobre.
  // Aqui a posição é calculada a partir do lugar original de cada seção na página.
  document.querySelectorAll('a[href="#inicio"], a[href="#sobre"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const secao = document.querySelector(link.getAttribute('href'));
      const inicioDaArea = areaFixa.parentElement.getBoundingClientRect().top + window.scrollY;
      const destino = inicioDaArea + secao.offsetTop - 70; // 70 = altura do menu
      const limite = inicioDaArea + areaFixa.offsetHeight - window.innerHeight; // depois daqui as soluções já cobrem o sobre
      window.scrollTo({ top: Math.max(0, Math.min(destino, limite)) });
    });
  });
}
