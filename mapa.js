// Mapa do Brasil em pontos (página Sobre). Não usa imagem: o contorno do país fica na lista CONTORNO,
// e o código desenha uma grade de pontos só dentro dele, num <canvas>.
// Mouse em cima: os pontos perto do cursor sobem, crescem e brilham.
// Atrás do texto: os pontos vão sumindo de forma radial, para o texto ficar fácil de ler.

// ===== Ajustes fáceis =====
const MAPA_COLUNAS = 72;          // quantos pontos cabem na largura do mapa: mais = pontos menores e mais juntos
const MAPA_TAMANHO_PONTO = 0.17;  // tamanho do ponto em relação ao espaço entre eles (0.5 = pontos se encostam)
const MAPA_ALCANCE_MOUSE = 0.11;  // alcance do mouse, em proporção da largura do mapa (0.11 = 11%)
const MAPA_ALTURA_SUBIDA = 9;     // quanto o ponto embaixo do mouse sobe, em pixels
const MAPA_SUAVIDADE = 0.14;      // velocidade com que os pontos sobem e descem: menor = mais macio
// Pontos atrás do texto: somem no meio e vão reaparecendo em degradê radial até a borda do texto.
const MAPA_OPACIDADE_TEXTO = 0;   // opacidade dos pontos no meio do texto (0 = somem, 1 = normais)
const MAPA_INICIO_DEGRADE = 0.6;  // onde os pontos começam a reaparecer: 0 = centro do texto, 1 = borda do texto
const MAPA_FIM_DEGRADE = 1.3;     // onde voltam ao normal: menor = os pontos chegam mais perto do texto

// Contorno do Brasil, em [longitude, latitude], dando a volta no sentido horário a partir do Oiapoque.
// É uma versão simplificada: serve para o desenho de pontos, não para medir distâncias.
const CONTORNO = [
  [-51.6, 4.4], [-51.0, 3.4], [-50.4, 1.9], [-49.9, 1.6], [-50.3, 0.4], [-49.3, -0.1], [-48.4, -0.8],
  [-47.8, -0.6], [-46.5, -1.0], [-44.9, -1.4], [-44.4, -2.5], [-43.4, -2.4], [-41.8, -2.8], [-40.0, -2.8],
  [-38.5, -3.7], [-37.2, -4.8], [-36.1, -5.1], [-35.2, -5.5], [-34.8, -7.2], [-35.0, -8.4], [-35.7, -9.7],
  [-36.9, -10.8], [-37.8, -12.0], [-38.6, -13.0], [-39.0, -14.8], [-38.9, -16.5], [-39.3, -17.9],
  [-39.8, -19.6], [-40.6, -21.0], [-41.0, -22.0], [-42.0, -23.0], [-43.2, -23.0], [-44.7, -23.4],
  [-46.3, -24.0], [-47.9, -25.2], [-48.6, -26.4], [-48.5, -27.6], [-48.8, -28.6], [-49.8, -29.6],
  [-50.6, -30.9], [-51.9, -32.3], [-52.7, -33.2], [-53.4, -33.7], [-53.2, -32.4], [-54.5, -31.8],
  [-55.6, -30.9], [-56.4, -30.4], [-57.6, -30.2], [-56.0, -28.6], [-55.0, -27.8], [-53.8, -27.1],
  [-53.6, -26.2], [-54.6, -25.5], [-54.3, -24.1], [-55.7, -22.5], [-57.9, -22.1], [-57.8, -20.6],
  [-58.1, -19.8], [-57.5, -18.0], [-58.3, -16.3], [-60.2, -16.2], [-60.4, -13.5], [-61.8, -13.5],
  [-63.0, -12.6], [-64.4, -12.4], [-65.0, -11.9], [-65.3, -10.9], [-65.4, -9.7], [-67.0, -10.3],
  [-68.4, -10.9], [-69.6, -11.0], [-70.6, -11.0], [-70.6, -9.5], [-72.1, -10.0], [-73.2, -9.4],
  [-73.9, -7.4], [-72.9, -5.2], [-71.4, -4.4], [-69.9, -4.2], [-69.4, -1.2], [-69.6, 0.0], [-70.0, 0.6],
  [-69.2, 1.1], [-66.9, 1.2], [-66.3, 0.8], [-65.5, 0.8], [-64.2, 1.5], [-64.8, 2.2], [-64.0, 3.9],
  [-62.8, 4.0], [-61.0, 4.6], [-60.6, 5.2], [-60.0, 5.0], [-59.6, 4.0], [-59.9, 2.4], [-59.0, 1.4],
  [-58.0, 1.5], [-57.0, 1.9], [-56.0, 1.9], [-55.0, 2.4], [-54.0, 2.2], [-52.9, 2.2], [-52.3, 3.0],
  [-51.7, 4.0]
];
// Os cantos do mapa. Os pinos do sobre.html usam a mesma conta:
// --x = (longitude + 74) / 39.2      --y = (5.3 - latitude) / 39.1      (em porcentagem)
const MAPA_LIMITES = { oeste: -74, leste: -34.8, norte: 5.3, sul: -33.8 };

(() => {
  const mapa = document.querySelector('.mapa');
  if (!mapa) return; // só existe na página Sobre

  const canvas = mapa.querySelector('.mapa-pontos');
  const contexto = canvas.getContext('2d');
  const texto = document.querySelector('.atuacao-texto');
  const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Contorno convertido para 0 a 1 (0 = canto de cima/esquerda do mapa, 1 = canto de baixo/direita)
  const largura = MAPA_LIMITES.leste - MAPA_LIMITES.oeste;
  const altura = MAPA_LIMITES.norte - MAPA_LIMITES.sul;
  const contorno = CONTORNO.map(([lon, lat]) => [(lon - MAPA_LIMITES.oeste) / largura, (MAPA_LIMITES.norte - lat) / altura]);

  // Confere se um ponto está dentro do contorno (conta quantas vezes uma linha imaginária cruza a borda)
  function dentroDoBrasil(x, y) {
    let dentro = false;
    for (let i = 0, j = contorno.length - 1; i < contorno.length; j = i++) {
      const [xi, yi] = contorno[i];
      const [xj, yj] = contorno[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) dentro = !dentro;
    }
    return dentro;
  }

  const suave = t => t * t * (3 - 2 * t); // começa e termina devagar
  const limitar = t => Math.min(1, Math.max(0, t));

  let pontos = [];       // cada ponto: x, y, opacidade (já com o efeito do texto) e quanto está subido agora
  let raioPonto = 2;
  let alcance = 100;
  let mouse = null;      // posição do mouse sobre o mapa, ou null quando está fora
  let rodando = false;

  // Monta a grade de pontos para o tamanho atual do mapa
  function montar() {
    const caixa = mapa.getBoundingClientRect();
    const densidade = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(caixa.width * densidade);
    canvas.height = Math.round(caixa.height * densidade);
    contexto.setTransform(densidade, 0, 0, densidade, 0, 0); // desenha em pixels de tela

    const espaco = caixa.width / MAPA_COLUNAS;
    raioPonto = Math.max(0.8, espaco * MAPA_TAMANHO_PONTO);
    alcance = caixa.width * MAPA_ALCANCE_MOUSE;

    // Área do texto, para os pontos sumirem atrás dele (só quando o texto fica por cima do mapa)
    let areaTexto = null;
    if (texto && getComputedStyle(texto).position === 'absolute') {
      const t = texto.getBoundingClientRect();
      areaTexto = {
        x: t.left + t.width / 2 - caixa.left, y: t.top + t.height / 2 - caixa.top,
        rx: t.width / 2, ry: t.height / 2
      };
    }

    pontos = [];
    const linhas = Math.round(caixa.height / espaco);
    for (let l = 0; l < linhas; l++) {
      for (let c = 0; c < MAPA_COLUNAS; c++) {
        const x = (c + 0.5) * espaco;
        const y = (l + 0.5) * espaco;
        if (!dentroDoBrasil(x / caixa.width, y / caixa.height)) continue;

        let opacidade = 1;
        if (areaTexto) {
          // Distância até o centro do texto, em formato oval: 0 = no meio, 1 = na borda do texto
          const d = Math.hypot((x - areaTexto.x) / areaTexto.rx, (y - areaTexto.y) / areaTexto.ry);
          const reaparecer = limitar((d - MAPA_INICIO_DEGRADE) / (MAPA_FIM_DEGRADE - MAPA_INICIO_DEGRADE));
          opacidade = MAPA_OPACIDADE_TEXTO + (1 - MAPA_OPACIDADE_TEXTO) * suave(reaparecer);
        }
        pontos.push({ x, y, opacidade, subida: 0 });
      }
    }
    desenhar();
  }

  function desenhar() {
    const { width, height } = canvas;
    contexto.clearRect(0, 0, width, height);
    pontos.forEach(ponto => {
      const s = ponto.subida; // 0 = parado, 1 = no ponto mais alto
      const y = ponto.y - s * MAPA_ALTURA_SUBIDA;
      const raio = raioPonto * (1 + s * 1.1);
      // brilho em volta dos pontos que estão subindo
      if (s > 0.05) {
        contexto.fillStyle = `rgba(143,123,255,${0.25 * s})`;
        contexto.beginPath();
        contexto.arc(ponto.x, y, raio * 3, 0, Math.PI * 2);
        contexto.fill();
      }
      // cor: de um roxo acinzentado (parado) para um lilás claro (subido)
      const r = Math.round(110 + 69 * s), g = Math.round(100 + 66 * s), b = Math.round(170 + 85 * s);
      const alfa = Math.min(1, ponto.opacidade * (0.55 + 0.45 * s) + s * 0.4);
      contexto.fillStyle = `rgba(${r},${g},${b},${alfa})`;
      contexto.beginPath();
      contexto.arc(ponto.x, y, raio, 0, Math.PI * 2);
      contexto.fill();
    });
  }

  // A cada quadro, cada ponto anda um pedaço do caminho até a altura certa. Para sozinho quando todos chegam.
  function animar() {
    let andando = false;
    pontos.forEach(ponto => {
      const alvo = mouse ? suave(limitar(1 - Math.hypot(ponto.x - mouse.x, ponto.y - mouse.y) / alcance)) : 0;
      const diferenca = alvo - ponto.subida;
      if (Math.abs(diferenca) < 0.002) ponto.subida = alvo;
      else { ponto.subida += diferenca * MAPA_SUAVIDADE; andando = true; }
    });
    desenhar();
    if (andando) requestAnimationFrame(animar);
    else rodando = false;
  }

  function comecar() {
    if (rodando || menosMovimento) return; // quem pede "menos movimento" vê os pontos parados
    rodando = true;
    requestAnimationFrame(animar);
  }

  mapa.addEventListener('pointermove', e => {
    const caixa = mapa.getBoundingClientRect();
    mouse = { x: e.clientX - caixa.left, y: e.clientY - caixa.top };
    comecar();
  });
  mapa.addEventListener('pointerleave', () => { mouse = null; comecar(); });

  new ResizeObserver(montar).observe(mapa);
  // o texto muda de tamanho ao trocar o idioma ou quando a fonte termina de carregar
  if (texto) new ResizeObserver(montar).observe(texto);
  montar();
})();
