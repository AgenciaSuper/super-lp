// Troca de idioma: cria o seletor PT/EN, aplica os textos de traducoes.js e lembra a escolha.
// Para usar em outra página, carregue traducoes.js e idiomas.js antes do script.js e marque os textos com data-i18n.
const IDIOMA_PADRAO = 'pt';
const CHAVE_IDIOMA = 'super-idioma'; // nome usado para guardar a escolha no navegador
// 'href': links que mudam com o idioma (ex.: o botão do WhatsApp da Soluções, com a mensagem pronta em PT ou EN)
const ATRIBUTOS_TRADUZIDOS = ['aria-label', 'aria-roledescription', 'content', 'alt', 'title', 'placeholder', 'href'];

// O try/catch existe porque alguns navegadores bloqueiam o localStorage (ex.: modo privado)
function lerIdiomaSalvo() {
  try {
    const salvo = localStorage.getItem(CHAVE_IDIOMA);
    return Object.hasOwn(IDIOMAS, salvo) ? salvo : IDIOMA_PADRAO;
  } catch {
    return IDIOMA_PADRAO;
  }
}

function salvarIdioma(idioma) {
  try {
    localStorage.setItem(CHAVE_IDIOMA, idioma);
  } catch {
    // sem localStorage o site funciona igual, só não lembra a escolha na próxima visita
  }
}

function criarSeletorIdioma() {
  const seletor = document.createElement('div');
  seletor.className = 'idioma';
  seletor.setAttribute('role', 'group');
  seletor.setAttribute('data-i18n-aria-label', 'idioma.seletor');

  Object.entries(IDIOMAS).forEach(([codigo, { sigla, nome, lang }]) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = sigla;
    botao.lang = lang;
    botao.dataset.idioma = codigo;
    botao.setAttribute('aria-label', nome);
    botao.addEventListener('click', () => trocarIdioma(codigo));
    seletor.append(botao);
  });

  document.querySelector('.topo-direita').prepend(seletor); // fica no topo, antes de "soluções digitais"
  return seletor;
}

const seletorIdioma = criarSeletorIdioma();
let idiomaAtual = null;

function aplicarIdioma(idioma) {
  const textos = TRADUCOES[idioma];
  idiomaAtual = idioma;
  document.documentElement.lang = IDIOMAS[idioma].lang;

  document.querySelectorAll('[data-i18n]').forEach(elemento => {
    elemento.innerHTML = textos[elemento.dataset.i18n];
  });
  ATRIBUTOS_TRADUZIDOS.forEach(atributo => {
    document.querySelectorAll(`[data-i18n-${atributo}]`).forEach(elemento => {
      elemento.setAttribute(atributo, textos[elemento.getAttribute(`data-i18n-${atributo}`)]);
    });
  });

  // Destaca o idioma ativo no seletor
  seletorIdioma.dataset.ativo = idioma;
  seletorIdioma.querySelectorAll('button').forEach(botao => {
    botao.setAttribute('aria-pressed', botao.dataset.idioma === idioma);
  });
}

function trocarIdioma(idioma) {
  if (idioma === idiomaAtual) return;
  salvarIdioma(idioma);
  aplicarIdioma(idioma);

  // Os textos novos aparecem aos poucos (a animação fica no style.css)
  const raiz = document.documentElement;
  raiz.classList.remove('idioma-surgindo');
  void raiz.offsetWidth; // faz o navegador reiniciar a animação em trocas seguidas
  raiz.classList.add('idioma-surgindo');
  setTimeout(() => raiz.classList.remove('idioma-surgindo'), 350);
}

aplicarIdioma(lerIdiomaSalvo());

// Ao voltar para esta página pelo botão "voltar", usa o idioma escolhido nas outras páginas
window.addEventListener('pageshow', e => {
  if (e.persisted) aplicarIdioma(lerIdiomaSalvo());
});
