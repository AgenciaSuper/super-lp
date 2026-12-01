// Feedbacks dos clientes: para adicionar, trocar ou tirar alguém, mexa só nesta lista.
// Cada pessoa tem um 'audio' OU um 'texto' (o depoimento escrito aparece num balão de mensagem, sem player).
// Fotos em IMG/ e áudios em AUDIO/. A duração mostrada no player vem do próprio arquivo de áudio.
const FEEDBACKS = [
  {
    nome: 'Joyce Luiza',
    instagram: '@joyceluizarantos',
    profissao: { pt: 'Nutricionista', en: 'Nutritionist' },
    foto: 'IMG/Joyce-Luiza-foto.webp',
    audio: 'AUDIO/Joyce-Luiza-audio.mp3'
  },
  {
    nome: 'Diego Araújo',
    instagram: '', // [PREENCHER] @ do Instagram do Diego
    profissao: { pt: 'Digital Insider', en: 'Digital Insider' },
    foto: 'IMG/feedback-diego.jpg',
    audio: 'AUDIO/Diego-Digital-Insider-audio.mp3'
  },
  {
    nome: 'Larissa Herculano',
    instagram: '@larissaherculanocontadora',
    profissao: { pt: 'Contadora Estratégica e Mentora de Contadores', en: 'Strategic Accountant and Mentor to Accountants' },
    foto: 'IMG/feedback-cliente-3.webp',
    texto: {
      pt: 'Desde o início, sua atuação foi excepcional e fez uma diferença significativa na minha empresa. É um profissional extremamente organizado, inteligente, criativo e que vai muito além daquilo que se propõe a entregar. Sua capacidade de enxergar oportunidades, propor soluções e contribuir estrategicamente é admirável. Mais do que um prestador de serviços, é um verdadeiro parceiro de negócios, que abraça os nossos objetivos como se fossem seus. Recomendo seu trabalho com absoluta confiança e satisfação!',
      en: 'From the very beginning, the work was exceptional and made a significant difference in my company. An extremely organized, intelligent and creative professional who goes far beyond what was promised. The ability to spot opportunities, propose solutions and contribute strategically is admirable. More than a service provider, a true business partner who embraces our goals as if they were their own. I recommend this work with absolute confidence and satisfaction!'
    }
  }
];

// O (() => { ... })() mantém os nomes daqui separados dos nomes do script.js
(() => {
  const palco = document.querySelector('.fb-palco');
  const player = palco.querySelector('.fb-player');
  const botaoPlay = player.querySelector('.fb-play');
  const onda = player.querySelector('.fb-onda');
  const duracao = player.querySelector('.fb-duracao');
  const audio = new Audio();
  audio.preload = 'metadata';

  const BARRAS = 26; // quantidade de barras da onda do player
  let aberto = null;   // qual cartão está aberto (null = nenhum, todos do mesmo tamanho)
  let audioDe = null;  // de qual cartão é o áudio carregado
  let ultimoPonteiro = 'mouse'; // mouse ou toque
  let timerSumir = null;
  let bloqueado = false; // o navegador barrou o som porque a pessoa ainda não clicou em nada

  palco.style.setProperty('--n', FEEDBACKS.length);

  // Cria os cartões. Os textos das profissões entram na lista de traduções,
  // e o idiomas.js (carregado depois deste arquivo) coloca o idioma certo.
  const cartoes = FEEDBACKS.map((pessoa, i) => {
    const chave = `feedbacks.profissao.${i}`;
    TRADUCOES.pt[chave] = pessoa.profissao.pt;
    TRADUCOES.en[chave] = pessoa.profissao.en;

    const cartao = document.createElement('article');
    cartao.className = 'fb-cartao';
    cartao.tabIndex = 0; // permite abrir pelo teclado, com a tecla Tab
    if (pessoa.nome) cartao.setAttribute('aria-label', pessoa.nome);

    const moldura = document.createElement('div');
    moldura.className = 'fb-moldura';
    const foto = document.createElement('img');
    foto.src = pessoa.foto;
    foto.alt = pessoa.nome;
    foto.draggable = false;
    foto.loading = 'lazy'; // só baixa quando a seção chega perto da tela
    foto.decoding = 'async';

    const info = document.createElement('div');
    info.className = 'fb-info';
    const quem = document.createElement('div');
    const nome = document.createElement('strong');
    nome.className = 'fb-nome';
    nome.textContent = pessoa.nome;
    const arroba = document.createElement('span');
    arroba.className = 'fb-arroba';
    arroba.textContent = pessoa.instagram;
    const tag = document.createElement('span');
    tag.className = 'fb-tag';
    tag.dataset.i18n = chave;
    quem.append(nome, arroba);
    info.append(quem, tag);
    // Depoimento escrito: balão de mensagem embaixo do nome
    if (pessoa.texto) {
      const chaveTexto = `feedbacks.depoimento.${i}`;
      TRADUCOES.pt[chaveTexto] = pessoa.texto.pt;
      TRADUCOES.en[chaveTexto] = pessoa.texto.en;
      const citacao = document.createElement('blockquote');
      citacao.className = 'fb-citacao';
      citacao.dataset.i18n = chaveTexto;
      const balao = document.createElement('div');
      balao.className = 'fb-balao';
      balao.append(citacao);
      info.append(balao);
      cartao.classList.add('com-texto');
    }

    moldura.append(foto, info);
    cartao.append(moldura);
    if (pessoa.texto) cartao.append(info); // fora da moldura, para o balão poder passar da borda de baixo
    palco.insertBefore(cartao, player);

    cartao.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      abrir(i);
      // Toca sozinho ao passar o mouse. O navegador só deixa tocar som depois que a pessoa
      // clicou em algo na página; antes disso, o áudio começa no primeiro clique (veja o pointerdown abaixo).
      if (pessoa.audio && audio.paused) audio.play().catch(erro => { if (erro.name === 'NotAllowedError') bloqueado = true; });
    });
    cartao.addEventListener('focusin', () => abrir(i));
    cartao.addEventListener('click', e => {
      if (ultimoPonteiro === 'mouse' || e.target.closest('.fb-player')) return;
      if (aberto === i) fechar(); else abrir(i); // no toque: um toque abre, outro fecha
    });
    return cartao;
  });

  // Barras da onda, com alturas variadas
  for (let i = 0; i < BARRAS; i++) {
    const barra = document.createElement('i');
    barra.style.setProperty('--h', (0.3 + 0.7 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))).toFixed(2));
    onda.append(barra);
  }
  const barras = [...onda.children];

  // ---------- Abrir e fechar os cartões ----------
  function abrir(i) {
    if (aberto === i) return;
    document.querySelector('.fb-dica')?.classList.add('vista'); // já entendeu: a dica some
    audio.pause();
    aberto = i;
    cartoes.forEach((cartao, n) => cartao.classList.toggle('aberto', n === i));
    clearTimeout(timerSumir);
    player.classList.remove('saindo');
    if (!FEEDBACKS[i].audio) { player.hidden = true; return; } // depoimento escrito: sem player
    cartoes[i].append(player); // o player é um só: vai para o cartão aberto
    player.hidden = false;
    if (audioDe !== i) carregarAudio(i);
  }

  function fechar() {
    if (aberto === null) return;
    audio.pause();
    aberto = null;
    cartoes.forEach(cartao => cartao.classList.remove('aberto'));
    // O player some aos poucos e só depois é escondido de vez
    player.classList.add('saindo');
    timerSumir = setTimeout(() => { player.hidden = true; }, 200);
  }

  // Mouse saiu de todos os cartões: fecha, a não ser que o teclado esteja usando um deles
  palco.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse' && !palco.querySelector(':focus-visible')) fechar();
  });
  palco.addEventListener('focusout', e => {
    if (!palco.contains(e.relatedTarget) && !palco.matches(':hover')) fechar();
  });
  // Toque fora dos cartões: fecha
  document.addEventListener('pointerdown', e => {
    ultimoPonteiro = e.pointerType;
    if (e.pointerType !== 'mouse' && !e.target.closest('.fb-cartao')) fechar();
    // Primeiro clique depois do bloqueio, com um cartão aberto pelo mouse: começa o áudio
    // (menos no botão de play, que já faz isso sozinho)
    if (bloqueado && e.pointerType === 'mouse') {
      bloqueado = false;
      if (aberto !== null && FEEDBACKS[aberto].audio && audio.paused && !e.target.closest('.fb-play')) audio.play().catch(() => {});
    }
  });

  // ---------- Player ----------
  function formatarTempo(segundos) {
    if (!isFinite(segundos)) return '--:--';
    const s = Math.round(segundos);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function mostrarEstado(tocando) {
    player.classList.toggle('tocando', tocando);
    const chave = tocando ? 'feedbacks.pausar' : 'feedbacks.tocar';
    botaoPlay.setAttribute('data-i18n-aria-label', chave); // o idiomas.js usa isto ao trocar o idioma
    botaoPlay.setAttribute('aria-label', TRADUCOES[document.documentElement.lang === 'en' ? 'en' : 'pt'][chave]);
  }

  function pintarProgresso() {
    const parte = audio.duration ? audio.currentTime / audio.duration : 0;
    barras.forEach((barra, i) => barra.classList.toggle('tocado', i / BARRAS < parte));
  }

  function carregarAudio(i) {
    audioDe = i;
    audio.src = FEEDBACKS[i].audio;
    duracao.textContent = '--:--';
    pintarProgresso();
  }

  audio.addEventListener('loadedmetadata', () => { duracao.textContent = formatarTempo(audio.duration); });
  audio.addEventListener('timeupdate', pintarProgresso);
  audio.addEventListener('play', () => mostrarEstado(true));
  audio.addEventListener('pause', () => mostrarEstado(false));
  audio.addEventListener('ended', () => { audio.currentTime = 0; pintarProgresso(); });
  botaoPlay.addEventListener('click', () => { if (audio.paused) audio.play(); else audio.pause(); });
})();
