// Efeitos que só existem na página Soluções (solucoes.html). Os textos ficam no traducoes.js.
// O (() => { ... })() mantém os nomes daqui separados dos nomes do script.js
(() => {
  const raiz = document.documentElement;
  const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // .so-js: o style.css só apaga as situações e as etapas quando sabe que este arquivo vai acendê-las.
  // .so-anima: os blocos surgem com a rolagem (quem pede "menos movimento" vê tudo direto)
  raiz.classList.add('so-js');
  if (!menosMovimento) raiz.classList.add('so-anima');

  // Mede a rolagem só uma vez por quadro, mesmo com muitos eventos de scroll
  const aoRolar = [];
  let agendado = false;
  function rolou() {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(() => { agendado = false; aoRolar.forEach(fn => fn()); });
  }
  window.addEventListener('scroll', rolou, { passive: true });
  window.addEventListener('resize', rolou);

  // ---------- Blocos que surgem ao entrar na tela ----------
  const blocos = document.querySelectorAll(
    '.so-esp-abertura, .so-esp-cabeca, .so-esp-corpo, .so-esp-visual, .so-perfil, .so-metodo-topo, .so-integradas-texto, .so-mapa, .so-destaque'
  );
  blocos.forEach(bloco => bloco.classList.add('so-revelar'));
  const observadorBlocos = new IntersectionObserver((entradas, observador) => {
    entradas.forEach(entrada => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target);
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.so-revelar').forEach(bloco => observadorBlocos.observe(bloco));

  // ---------- Problemas: roleta de situações ----------
  // A trilha (.so-problemas-grade) fica alta e o palco, preso na tela. A rolagem pela trilha decide qual situação
  // está no centro. Cada situação para um pouco no centro antes de a próxima subir (PARADA).
  const trilhaRoleta = document.querySelector('.so-problemas-grade');
  const situacoes = [...document.querySelectorAll('.so-situacao')];
  const ROLAGEM_POR_SITUACAO = 34; // quanto rolar para passar de uma situação à outra, em % da altura da tela
  const PARADA = 0.4;              // parte desse caminho em que a situação fica parada no centro (0 a 0.9)

  if (trilhaRoleta && situacoes.length) {
    trilhaRoleta.classList.add('so-roleta');
    trilhaRoleta.style.height = `calc(100vh - 72px + ${(situacoes.length - 1) * ROLAGEM_POR_SITUACAO}vh)`;
    const palco = trilhaRoleta.querySelector('.so-problemas-palco');
    const suave = t => t * t * (3 - 2 * t);

    function girarRoleta() {
      const percurso = trilhaRoleta.offsetHeight - palco.offsetHeight;
      const andado = Math.min(percurso, Math.max(0, 72 - trilhaRoleta.getBoundingClientRect().top));
      const bruto = percurso > 0 ? andado / percurso * (situacoes.length - 1) : 0;
      // segura cada situação no centro durante a PARADA e faz a troca suave no resto do caminho
      const base = Math.floor(bruto);
      const resto = bruto - base;
      const meia = PARADA / 2;
      const troca = resto <= meia ? 0 : resto >= 1 - meia ? 1 : suave((resto - meia) / (1 - PARADA));
      const posicao = Math.min(situacoes.length - 1, base + troca);

      situacoes.forEach((item, i) => {
        const d = i - posicao;
        const ad = Math.abs(d);
        item.style.setProperty('--d', d.toFixed(3));
        item.style.setProperty('--ad', ad.toFixed(3));
        item.style.zIndex = String(10 - Math.round(ad));
        item.classList.toggle('ativa', ad < 0.5);
      });
    }
    aoRolar.push(girarRoleta);
  }

  // ---------- Menu das especialidades: destaca a especialidade que está na tela ----------
  const linksEsp = [...document.querySelectorAll('.so-nav a')];
  const especialidades = linksEsp.map(link => document.querySelector(link.getAttribute('href')));
  const trilhaMenu = document.querySelector('.so-nav ul');
  let linkAtual = null;

  function destacarEspecialidade() {
    const linha = 140; // pouco abaixo do topo e do menu presos
    let ativo = null;
    especialidades.forEach((secao, i) => {
      const r = secao.getBoundingClientRect();
      if (r.top <= linha && r.bottom > linha) ativo = linksEsp[i];
    });
    if (ativo === linkAtual) return;
    linkAtual = ativo;
    linksEsp.forEach(link => {
      const eAtivo = link === ativo;
      link.classList.toggle('ativo', eAtivo);
      if (eAtivo) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    // No celular o menu rola de lado: leva o link ativo para o meio, sem mexer na rolagem da página
    if (ativo && trilhaMenu.scrollWidth > trilhaMenu.clientWidth) {
      const alvo = ativo.offsetLeft - (trilhaMenu.clientWidth - ativo.offsetWidth) / 2;
      trilhaMenu.scrollTo({ left: alvo, behavior: menosMovimento ? 'auto' : 'smooth' });
    }
  }
  if (linksEsp.length) aoRolar.push(destacarEspecialidade);

  // ---------- Método: a linha se preenche com a rolagem e cada etapa acende quando a linha chega nela ----------
  const listaEtapas = document.querySelector('.so-etapas');
  const etapas = listaEtapas ? [...listaEtapas.children] : [];

  function avancarMetodo() {
    const r = listaEtapas.getBoundingClientRect();
    const altura = window.innerHeight;
    // começa quando a lista chega a 80% da tela e termina quando o fim dela passa de 55%
    const inicio = altura * 0.8;
    const fim = altura * 0.55;
    const progresso = Math.min(1, Math.max(0, (inicio - r.top) / (r.height + inicio - fim)));
    listaEtapas.style.setProperty('--progresso', progresso.toFixed(3));
    const vertical = getComputedStyle(listaEtapas).gridTemplateColumns.split(' ').length === 1;
    etapas.forEach((etapa, i) => {
      // posição do ponto ao longo da linha (0 a 1): na horizontal a linha vai do 1º ao último ponto,
      // então o ponto i fica em i / (total - 1); na vertical, pela altura do card
      const posicao = vertical
        ? (etapa.offsetTop + 22) / listaEtapas.offsetHeight
        : i / Math.max(1, etapas.length - 1);
      etapa.classList.toggle('alcancada', progresso >= posicao - 0.001 && progresso > 0);
    });
  }
  if (listaEtapas) aoRolar.push(avancarMetodo);

  // ---------- Diagrama das especialidades: desenha as 5 linhas (do raio até cada nome) e o círculo de fundo ----------
  // As posições vêm do --x/--y de cada <li> no HTML (é o único lugar para ajustar). Aqui só medimos onde cada
  // nome ficou e traçamos a linha da borda do raio até a borda do nome, com uma folga, nunca por baixo deles.
  // O acender no mouse/foco é só CSS (style.css, "soluções: diagrama").
  const mapa = document.querySelector('.so-mapa');
  if (mapa) {
    const linhasSvg = mapa.querySelector('.so-mapa-linhas');
    const raio = mapa.querySelector('.so-raio');
    const nos = [...mapa.querySelectorAll('.so-mapa-nos a')];
    const FOLGA = 6;           // espaço (px) entre a linha e o raio / o nome
    const RAIO_ANEL = 0.36;    // até onde vai o anel de texto, em fração da largura do desenho do raio
    const degrade = (id, x1, y1, x2, y2, de, ate) =>
      `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
      `<stop offset="0" stop-color="#8f7bff" stop-opacity="${de}"/><stop offset="1" stop-color="#8f7bff" stop-opacity="${ate}"/></linearGradient>`;

    function desenharMapa() {
      if (getComputedStyle(linhasSvg).display === 'none') return; // no celular o diagrama vira lista
      const caixa = mapa.getBoundingClientRect();
      if (!caixa.width) return;
      const cx = caixa.width / 2, cy = caixa.height / 2;
      const inicio = raio.getBoundingClientRect().width * RAIO_ANEL + FOLGA;
      let defs = '', linhas = '', raioCirculo = 0;

      nos.forEach(no => {
        const r = no.getBoundingClientRect();
        const nx = r.left + r.width / 2 - caixa.left, ny = r.top + r.height / 2 - caixa.top;
        const dx = nx - cx, dy = ny - cy, dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist, uy = dy / dist;
        raioCirculo += dist / nos.length;
        // quanto recuar a partir do centro do nome para parar na borda dele (+ folga)
        const recuo = Math.min((r.width / 2 + FOLGA) / Math.max(Math.abs(ux), 1e-6), (r.height / 2 + FOLGA) / Math.max(Math.abs(uy), 1e-6));
        const x1 = (cx + ux * inicio).toFixed(1), y1 = (cy + uy * inicio).toFixed(1);
        const x2 = (nx - ux * recuo).toFixed(1), y2 = (ny - uy * recuo).toFixed(1);
        const id = 'so-linha-' + no.dataset.esp;
        defs += degrade(id, x1, y1, x2, y2, 0.15, 0.55) + degrade(id + '-forte', x1, y1, x2, y2, 0.45, 1);
        linhas += `<line class="so-linha" data-esp="${no.dataset.esp}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="url(#${id})" vector-effect="non-scaling-stroke"/>`;
      });

      linhasSvg.setAttribute('viewBox', `0 0 ${caixa.width} ${caixa.height}`);
      linhasSvg.innerHTML = `<defs>${defs}</defs>` +
        `<circle class="so-mapa-circulo" cx="${cx}" cy="${cy}" r="${raioCirculo.toFixed(1)}" vector-effect="non-scaling-stroke"/>` + linhas;
    }

    // redesenha quando o tamanho muda (janela, troca de idioma muda a largura dos nomes, fonte carregando)
    const observador = new ResizeObserver(() => requestAnimationFrame(desenharMapa));
    observador.observe(mapa);
    nos.forEach(no => observador.observe(no));
    if (document.fonts) document.fonts.ready.then(desenharMapa);
    desenharMapa();
  }
  // ---------- Vídeo do site (Tecnologia): só baixa e toca quando aparece na tela ----------
  // (vale para todos os vídeos .so-video da página: o do site na Tecnologia e o do visor no Audiovisual)
  document.querySelectorAll('.so-video').forEach(video => {
    if (menosMovimento) {
      // sem tocar sozinho: mostra a imagem de capa e deixa os controles para quem quiser assistir
      video.src = video.dataset.src;
      video.controls = true;
    } else {
      new IntersectionObserver(entradas => {
        if (entradas[0].isIntersecting) {
          if (!video.src) video.src = video.dataset.src;
          video.play().catch(() => {}); // alguns navegadores bloqueiam; aí fica a imagem de capa
        } else {
          video.pause();
        }
      }, { threshold: 0.25 }).observe(video);
    }
  });

  // ---------- Visor da câmera (Audiovisual): o contador de tempo corre enquanto está na tela ----------
  const tempo = document.querySelector('.so-visor-tempo');
  if (tempo && !menosMovimento) {
    let quadros = 12 * 24 + 8; // começa em 00:00:12:08 (24 quadros por segundo)
    let rodando = null;
    const dois = n => String(n).padStart(2, '0');
    new IntersectionObserver(entradas => {
      clearInterval(rodando);
      if (!entradas[0].isIntersecting) return;
      rodando = setInterval(() => {
        quadros++;
        const s = Math.floor(quadros / 24);
        tempo.textContent = `${dois(Math.floor(s / 3600))}:${dois(Math.floor(s / 60) % 60)}:${dois(s % 60)}:${dois(quadros % 24)}`;
      }, 1000 / 24);
    }).observe(tempo);
  }

  rolou(); // posição certa já ao abrir a página (inclusive vindo de um link com #)
})();
