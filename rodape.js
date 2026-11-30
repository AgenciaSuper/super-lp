// CTA final e rodapé: todos os textos e links ficam aqui. Para mudar algo, mexa só neste objeto.
// link vazio ('') mostra o texto sem ser clicável: é o caso do que ainda não tem endereço.
const WHATSAPP = 'https://wa.me/5583981665363';
// link do WhatsApp com a mensagem pronta sobre um serviço
const whatsSobre = servico => `${WHATSAPP}?text=${encodeURIComponent(`Olá! Quero saber mais sobre ${servico}.`)}`;

const RODAPE = {
  linkCta: WHATSAPP, // botão "Quero atrair mais clientes!"

  navegacao: {
    titulo: { pt: 'Navegação', en: 'Navigation' },
    itens: [
      { texto: { pt: 'Início', en: 'Home' }, link: '#inicio' },
      { texto: { pt: 'Sobre', en: 'About' }, link: '#sobre' },
      { texto: { pt: 'Soluções', en: 'Solutions' }, link: '#solucoes' },
      { texto: { pt: 'Portfólio', en: 'Portfolio' }, link: '#portfolio' },
      { texto: { pt: 'Contato', en: 'Contact' }, link: '#contato' }
    ]
  },

  servicos: {
    titulo: { pt: 'Serviços', en: 'Services' },
    itens: [
      // cada serviço abre o WhatsApp com a mensagem pronta sobre ele
      { texto: { pt: 'Social media', en: 'Social media' }, link: whatsSobre('Social media') },
      { texto: { pt: 'Branding', en: 'Branding' }, link: whatsSobre('Branding') },
      { texto: { pt: 'Audiovisual', en: 'Audiovisual' }, link: whatsSobre('Audiovisual') },
      { texto: { pt: 'Sites e Sistemas', en: 'Websites and Systems' }, link: whatsSobre('Sites e Sistemas') },
      { texto: { pt: 'SaaS', en: 'SaaS' }, link: whatsSobre('SaaS') }
    ]
  },

  contatos: {
    titulo: { pt: 'Contatos', en: 'Contacts' },
    itens: [
      { texto: { pt: 'agenciasuper.br@gmail.com', en: 'agenciasuper.br@gmail.com' }, link: 'mailto:agenciasuper.br@gmail.com' },
      { texto: { pt: 'WhatsApp', en: 'WhatsApp' }, link: WHATSAPP },
      { texto: { pt: 'Instagram', en: 'Instagram' }, link: 'https://www.instagram.com/super.solucoesdigitais/' },
      { texto: { pt: 'Behance', en: 'Behance' }, link: 'https://www.behance.net/agenciasuperbr' }
    ]
  },

  legal: {
    // {ano} vira o ano atual automaticamente
    direitos: {
      pt: '© {ano} Super soluções digitais.<br>Todos os direitos reservados.',
      en: '© {ano} Super soluções digitais.<br>All rights reserved.'
    },
    // links da linha de baixo (política de privacidade etc.). Vazio: só o texto dos direitos
    itens: []
  }
};

// O (() => { ... })() mantém os nomes daqui separados dos nomes do script.js
(() => {
  const grade = document.querySelector('.rodape-grade');
  const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Os textos entram na lista de traduções, e o idiomas.js (carregado depois deste arquivo) coloca o idioma certo
  function traduzir(elemento, chave, textos) {
    TRADUCOES.pt[chave] = textos.pt;
    TRADUCOES.en[chave] = textos.en;
    elemento.dataset.i18n = chave;
    return elemento;
  }

  function criarItem(item, chave) {
    if (item.acao) { // botão que faz alguma coisa na própria página (ex.: abrir as preferências de cookies)
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'rp-item rp-botao';
      botao.dataset.acao = item.acao;
      return traduzir(botao, chave, item.texto);
    }
    const elemento = document.createElement(item.link ? 'a' : 'span');
    elemento.className = 'rp-item';
    if (item.link) {
      // Link para uma seção (#contato etc.) que não existe nesta página: leva para a seção na home
      const link = item.link.startsWith('#') && !document.querySelector(item.link) ? `index.html${item.link}` : item.link;
      elemento.setAttribute('href', link);
      // Link para a página aberta agora (ex.: "Sobre" dentro da sobre.html): fica destacado
      if (link.replace(/.html$/, '') === location.pathname.split('/').pop().replace(/.html$/, '')) { // vale com ou sem .html
        elemento.classList.add('ativo');
        elemento.setAttribute('aria-current', 'page');
      }
      if (item.link.startsWith('http')) { // endereços de fora abrem em nova aba
        elemento.target = '_blank';
        elemento.rel = 'noopener';
      }
    }
    return traduzir(elemento, chave, item.texto);
  }

  function criarLista(nome, itens) {
    const lista = document.createElement('ul');
    lista.className = 'rp-lista';
    itens.forEach((item, i) => {
      const linha = document.createElement('li');
      linha.append(criarItem(item, `rodape.${nome}.${i}`));
      lista.append(linha);
    });
    return lista;
  }

  ['navegacao', 'servicos', 'contatos'].forEach(nome => {
    const coluna = document.createElement('div');
    const titulo = traduzir(document.createElement('h2'), `rodape.${nome}.titulo`, RODAPE[nome].titulo);
    titulo.className = 'rp-titulo';
    coluna.append(titulo, criarLista(nome, RODAPE[nome].itens));
    grade.append(coluna);
  });

  const legal = document.createElement('div');
  legal.className = 'rp-legal';
  const ano = new Date().getFullYear();
  legal.append(
    traduzir(document.createElement('p'), 'rodape.direitos', {
      pt: RODAPE.legal.direitos.pt.replace('{ano}', ano),
      en: RODAPE.legal.direitos.en.replace('{ano}', ano)
    }),
    ...(RODAPE.legal.itens.length ? [criarLista('legal', RODAPE.legal.itens)] : [])
  );
  grade.append(legal);

  // Botão do CTA final. Se o botão já tem um link próprio por idioma (data-i18n-href, como na página Soluções,
  // com a mensagem pronta do WhatsApp), quem cuida dele é o idiomas.js
  const botaoCta = document.querySelector('.cta-final .btn-cta');
  if (botaoCta && !botaoCta.hasAttribute('data-i18n-href')) botaoCta.href = RODAPE.linkCta;

  // A caixa do CTA é desenhada quando a seção entra na tela
  const caixa = document.querySelector('.cta-final .cta-caixa'); // só a da chamada final (a página Sobre tem outra no título)
  if (caixa && !menosMovimento) {
    caixa.classList.add('esperando');
    new IntersectionObserver((entradas, observador) => {
      if (!entradas[0].isIntersecting) return;
      caixa.classList.remove('esperando');
      observador.disconnect();
    }, { threshold: 0.5 }).observe(caixa);
  }

  // Destaque da seção atual no menu do topo e no do rodapé: é a última seção cujo início já passou do meio da tela.
  // Conta pela posição porque o hero e o sobre continuam presos atrás das outras seções, e o
  // IntersectionObserver os veria como visíveis mesmo cobertos.
  // Só entram os links para seções desta página (#inicio etc.). Links para outra página
  // (sobre.html, index.html#contato) ficam de fora, então na página Sobre nada é destacado pela rolagem.
  const linksMenu = [...grade.firstElementChild.querySelectorAll('a')]; // coluna "Navegação"
  const linksTopo = [...document.querySelectorAll('.menu a')];
  const linksSecao = [...linksTopo, ...linksMenu].filter(link => {
    const destino = link.getAttribute('href');
    return destino.startsWith('#') && document.querySelector(destino);
  });
  const secoes = [...new Set(linksSecao.map(link => link.getAttribute('href')))]
    .map(destino => document.querySelector(destino));
  if (!secoes.length) return;

  function destacar() {
    const meio = window.innerHeight / 2;
    let ativa = 0;
    secoes.forEach((secao, i) => {
      if (secao.getBoundingClientRect().top <= meio) ativa = i;
    });
    // Em telas altas, a última seção pode nunca chegar ao meio: no fim da página, ela é a seção atual
    const noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (noFim) ativa = secoes.length - 1;

    const linkAtivo = `#${secoes[ativa].id}`;
    linksSecao.forEach(link => {
      link.classList.toggle('ativo', link.getAttribute('href') === linkAtivo);
    });
  }

  let agendado = false;
  window.addEventListener('scroll', () => {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(() => { agendado = false; destacar(); });
  }, { passive: true });
  window.addEventListener('resize', destacar);
  destacar();
})();
