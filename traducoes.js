// Todos os textos do site, em um só lugar, nos dois idiomas.
// Como usar: no HTML, marque o elemento com data-i18n="nome.do.texto" e cadastre o nome aqui nos dois idiomas.
// Para atributos, use data-i18n-aria-label, data-i18n-content, data-i18n-alt, data-i18n-placeholder etc.
const IDIOMAS = {
  pt: { sigla: 'PT', nome: 'Português (Brasil)', lang: 'pt-BR' },
  en: { sigla: 'EN', nome: 'English', lang: 'en' }
};

const TRADUCOES = {
  pt: {
    'meta.titulo': 'Super Soluções Digitais | Marketing de Alta Performance',
    'meta.descricao': 'Estratégia, design e performance em um único time.',

    'idioma.seletor': 'Selecionar idioma',

    'menu.rotulo': 'Principal',
    'menu.inicio': 'Início',
    'menu.sobre': 'Sobre',
    'menu.solucoes': 'Soluções',
    'menu.portfolio': 'Portfólio',
    'menu.contato': 'Contato',
    'topo.complemento': 'soluções<br>digitais',

    'hero.titulo': 'Transforme Seu Negócio com<br><strong>Marketing de <em>Alta Performance</em></strong>',
    'hero.caixa': '<strong>Soluções completas</strong> em marketing digital, design e performance para escalar o seu negócio.',
    'hero.cta': 'Quero atrair<br>mais clientes!',

    'faixa.clientes': '+300 clientes atendidos',
    'faixa.faturamento': '+R$ 2 milhões faturados em projetos de performance',
    'faixa.anos': '+6 anos de mercado',

    'sobre.titulo': 'Não fazemos marketing.<br><span>Construímos máquinas de crescimento.</span>',
    'sobre.texto': 'A Super nasceu para resolver um problema que toda empresa enfrenta: <strong>marketing bonito que não vende.</strong>',
    'sobre.destaque': 'Unimos estratégia, design e performance em um único time, para que cada peça, cada campanha e cada ação trabalhem por um só objetivo, o seu resultado.',
    'sobre.botao': 'Falar com a Super',
    'sobre.aviso': 'Clique e fale com a gente no WhatsApp.',

    'carrossel.tipo': 'carrossel',
    'carrossel.anterior': 'Anterior',
    'carrossel.proximo': 'Próximo',

    // "+&nbsp;" mantém o + junto da palavra seguinte, para a linha quebrar sempre antes do +
    'estrategia.chamada': 'Planejamento &amp;<br>posicionamento de marca',
    'estrategia.titulo': 'estratégia',
    'estrategia.texto': 'Social Media +&nbsp;planejamento estratégico +&nbsp;gestão de redes sociais +&nbsp;calendário editorial +&nbsp;conteúdo de autoridade',

    'branding.chamada': 'Identidade &amp;<br>percepção de marca',
    'branding.titulo': 'branding',
    'branding.texto': 'Identidade visual +&nbsp;design gráfico +&nbsp;direção de arte +&nbsp;materiais institucionais +&nbsp;comunicação visual',

    'audiovisual.chamada': 'Produção &amp;<br>comunicação visual',
    'audiovisual.titulo': 'audiovisual',
    'audiovisual.texto': 'Produção de vídeos +&nbsp;captação profissional +&nbsp;edição +&nbsp;vídeos comerciais +&nbsp;conteúdo para redes sociais',

    'tecnologia.chamada': 'Presença &amp;<br>soluções digitais',
    'tecnologia.titulo': 'tecnologia',
    'tecnologia.texto': 'Sites institucionais +&nbsp;landing pages +&nbsp;e-commerce +&nbsp;produtos digitais +&nbsp;SaaS +&nbsp;soluções personalizadas',

    'performance.chamada': 'Resultado &amp;<br>crescimento no digital',
    'performance.titulo': 'performance',
    'performance.texto': 'Redes sociais +&nbsp;campanhas +&nbsp;gestão de tráfego +&nbsp;conteúdo de autoridade +&nbsp;geração de leads',

    'solucao.titulo': 'Operação completa, do<br>diagnóstico até às vendas.',
    'solucao.texto1': 'Sua empresa não precisa contratar vários profissionais para ter uma operação de marketing completa, estratégica e orientada a resultados.',
    'solucao.texto2': 'A Super integra estratégia, branding, audiovisual, performance e tecnologia em uma única parceria, reunindo tudo o que seu negócio precisa para crescer.',
    'solucao.cta': 'Quero ter<br>resultado.',
    'solucao.cta-rotulo': 'Quero ter resultado: falar no WhatsApp',

    'clientes.titulo': 'Empresas que confiaram em nosso trabalho.',

    'feedbacks.titulo': '<span>Veja os feedbacks</span> de alguns<br>profissionais parceiros<br>da Super.',
    'feedbacks.texto': 'Empresas, marcas pessoais e infoprodutores que colocaram o projeto em nossa mão.',
    'feedbacks.dica': 'Toque na foto para ver o feedback',
    'feedbacks.rotulo': 'Feedbacks de clientes',
    'feedbacks.tocar': 'Tocar áudio do feedback',
    'feedbacks.pausar': 'Pausar áudio do feedback',

    'portfolio.rotulo': 'Portfólio',
    'portfolio.botao': 'Ver portfólio completo',

    'processos.titulo': '<span>Processos definidos.</span><br><span>Comunicação transparente.</span><br><span>Resultados acompanhados.</span>',
    'processos.texto': 'Do primeiro diagnóstico à entrega, cada etapa tem objetivos, prazos e responsáveis definidos. Você acompanha a evolução do projeto, sabe o que está sendo feito e quais são os próximos passos. Sem improvisos, sem ruídos e sem surpresas.',

    'cta.linha1': 'Vamos construir sua',
    'cta.linha2': 'máquina de crescimento?',
    'cta.rotulo': 'Quero atrair mais clientes: falar no WhatsApp',
    'rodape.rotulo': 'Rodapé',

    // ===== Página Sobre (sobre.html) =====
    'meta.sobre.titulo': 'Sobre | Super Soluções Digitais',
    'meta.sobre.descricao': 'Conheça a Super e o seu fundador: uma operação pensada para fazer marcas crescerem.',

    'pgsobre.chamada': 'Mais do que uma agência.',
    // cada linha com pc-selecao tem a mesma seleção animada do título de Processos, uma linha de cada vez
    'pgsobre.titulo': '<span class="pc-selecao">Uma operação pensada</span><br><span class="pc-selecao">para fazer marcas</span><br><span class="pc-selecao">crescerem.</span>',
    'pgsobre.apoio': 'Não estamos aqui apenas para fazer sua marca aparecer. Estamos aqui para fazê-la avançar.',

    'pgsobre.quem.titulo': 'Quem é a Super?',
    'pgsobre.quem.texto1': 'A SUPER Soluções Digitais é uma agência que integra diferentes especialidades do universo digital em uma única operação.',
    'pgsobre.quem.texto2': 'Atuamos desde a construção da identidade e do posicionamento de marcas até o desenvolvimento de plataformas digitais, produção audiovisual e campanhas de performance.',
    'pgsobre.quem.texto3': 'Trabalhamos com empresas e marcas pessoais em diferentes momentos: desde quem está começando e precisa construir uma presença profissional até negócios que desejam se reposicionar, fortalecer seu posicionamento e ampliar seus resultados.',

    'pgsobre.numeros.rotulo': 'A Super em números',
    'pgsobre.numero.anos': 'anos de<br>experiência',
    'pgsobre.numero.pilares': 'pilares de<br>atuação',
    'pgsobre.numero.visao': 'visão<br>integrada',
    'pgsobre.numero.clientes': 'clientes<br>atendidos',

    'pgsobre.fundador.etiqueta': 'Founder',
    'pgsobre.fundador.foto': 'Kayky Naydson, fundador da Super',
    'pgsobre.fundador.bio1': 'Minha trajetória no mercado digital começou a partir do interesse por comunicação, tecnologia e criação. Ainda muito jovem, despertei uma curiosidade sobre os processos por trás da produção de conteúdo, da construção de identidades visuais e da comunicação na internet.',
    'pgsobre.fundador.bio2': 'Iniciei minha trajetória profissional aos 12 anos, tive meu primeiro contato com o design aos 14 e, aos 15, comecei a empreender. O que inicialmente era um interesse pelo meio criativo se transformou em uma ocupação profissional e, posteriormente, na construção de um negócio.',
    'pgsobre.fundador.bio3': 'Ao longo de mais de seis anos de experiência, ampliei minha atuação para diferentes áreas do marketing digital, desenvolvendo conhecimentos em estratégia, branding, audiovisual, performance e tecnologia. Essa vivência tornou clara uma visão importante: resultados consistentes exigem mais do que boas entregas isoladas. Exigem planejamento, integração de competências e execução orientada a objetivos.',
    'pgsobre.fundador.whats': 'Falar comigo<br>direto',
    'pgsobre.fundador.whats-rotulo': 'Falar direto com o Kayky no WhatsApp',
    'pgsobre.fundador.instagram-rotulo': 'Instagram do Kayky: @kayky.naydson (abre em nova aba)',

    'pgsobre.atuacao.titulo': 'Onde sua marca estiver,<br>a Super pode chegar.',
    'pgsobre.atuacao.texto': 'Nossa atuação já ultrapassou fronteiras regionais, conectando a Super a empresas e projetos em diferentes partes do Brasil. Com uma operação digital e soluções integradas, estamos preparados para atender novos mercados e construir parcerias em todo o território nacional.',
    'pgsobre.atuacao.rotulo': 'Estados atendidos pela Super',
    'pgsobre.atuacao.df': 'Distrito Federal',

    'pgsobre.cta.linha1': 'Pronto para fazer sua marca',
    'pgsobre.cta.linha2': 'avançar de verdade?',

    // ===== Página Portfólio (portfolio.html) =====
    'meta.portfolio.titulo': 'Portfólio | SUPER Soluções Digitais',
    'meta.portfolio.descricao': 'Conheça os projetos da SUPER: criativos, branding, sites e mais. Explore por área.',
    'pa.titulo': 'Portfólio',
    'pa.subtitulo': 'Do que a sua marca precisa? Explore por área.',
    'pa.rotulo': 'Categorias do portfólio',
    'pa.anterior': 'Anterior',
    'pa.proximo': 'Próximo',
    'pa.de': 'de',
    'pa.inspecionar': 'Inspecionar',
    'pf.todos': 'Todos',
    // páginas de categoria (categoria.html); os textos de cada categoria e projeto ficam no projetos.js
    'ar.voltar': 'Voltar ao portfólio',
    'ar.projetos': 'Projetos',
    'ar.cta.botao': 'Quero saber mais',
    'ar.outras': 'Ver outras categorias',
    'ar.fechar': 'Fechar',
    'ar.site': 'Ver no ar',
    'cat.filtros': 'Filtrar projetos por serviço',
    // seção Performance e páginas de case (case.html); os textos de cada case ficam no projetos.js
    'pe.titulo': 'Performance não é palpite. É método.',
    'pe.subtitulo': 'Veja como diagnóstico, estratégia e acompanhamento viram resultado.',
    'pe.rotulo': 'Cases de performance',
    'pe.filtros': 'Filtrar cases',
    'pe.ver': 'Ver case',
    'cs.numeros': 'Números em destaque',
    'cs.desafio': 'O desafio',
    'cs.fizemos': 'O que fizemos',
    'cs.resultados': 'Resultados',
    'cs.antesdepois': 'Antes e depois',
    'cs.antes': 'Antes',
    'cs.depois': 'Depois',
    'cs.cta.titulo': 'Quer resultados assim?',
    'cs.outros': 'Ver outros cases',
    // folha do projeto (folha-projeto.js)
    'fp.fechar': 'Fechar projeto',
    'fp.perfil': 'Super',
    'fp.ferramentas': 'Ferramentas',
    'fp.compartilhar': 'Compartilhar',
    'fp.instagram': 'Instagram',
    'fp.orcamento': 'Orçamento',
    'fp.copiado': 'Link copiado!',
    'fp.sobre': 'Sobre o projeto',
    'fp.rod.ferramentas': 'Ferramentas',
    'fp.rod.campos': 'Campos de criação',
    'fp.rod.tags': 'Tags',
    'fp.cta': 'Gostou? Vamos criar o seu.',
    'fp.cta.botao': 'Quero o meu projeto',
    'fp.mais': 'Mais projetos de',
    'fp.direitos': '© Super Soluções Digitais. Todos os direitos reservados.',

    // ===== Página Contato (contato.html) =====
    'meta.contato.titulo': 'Contato | SUPER Soluções Digitais',
    'meta.contato.descricao': 'Fale com a SUPER pelo formulário, WhatsApp, Instagram ou e-mail. Respondemos em até 24h.',

    'contato.falar.titulo': 'Vamos falar sobre<br>o seu próximo projeto?',
    'contato.falar.texto': 'Preencha o formulário ou chame a gente no WhatsApp. Conte o que você vende e onde quer chegar: respondemos em até 24h.',

    'contato.form.rotulo': 'Formulário de contato',
    'contato.form.nome': 'Nome',
    'contato.form.nome.ph': 'Como podemos chamar você?',
    'contato.form.whats': 'WhatsApp',
    'contato.form.whats.ph': 'Seu número com DDD',
    'contato.form.empresa': 'Empresa ou marca <small>(opcional)</small>',
    'contato.form.empresa.ph': 'Nome da sua empresa ou marca',
    'contato.form.servico': 'O que você precisa?',
    'contato.form.servico.escolha': 'Selecione uma opção',
    'contato.form.servico.estrategia': 'Estratégia &amp; Social Media',
    'contato.form.servico.audiovisual': 'Audiovisual',
    'contato.form.servico.branding': 'Branding &amp; Design',
    'contato.form.servico.performance': 'Performance &amp; Tráfego Pago',
    'contato.form.servico.tecnologia': 'Tecnologia &amp; Desenvolvimento',
    'contato.form.servico.naosei': 'Ainda não sei',
    'contato.form.mensagem': 'Sua mensagem <small>(opcional)</small>',
    'contato.form.mensagem.ph': 'Ex.: quero renovar a identidade da minha loja e vender mais pelo Instagram.',
    'contato.form.enviar': 'Enviar minha solicitação',
    'contato.form.enviando': 'Enviando...',
    'contato.form.erro.nome': 'Informe como podemos chamar você.',
    'contato.form.erro.whats': 'Informe um número de WhatsApp válido, com DDD.',
    'contato.form.sucesso': 'Mensagem enviada! Respondemos em até 24h pelo WhatsApp que você informou.',
    'contato.form.erro': 'Não foi possível enviar sua mensagem. Verifique os dados e tente novamente.',
    'contato.form.privacidade': 'Usamos seus dados só para responder ao seu contato.',

    'contato.canais.rotulo': 'Canais de atendimento',
    'contato.whats.nome': 'WhatsApp',
    'contato.whats.texto': 'O jeito mais rápido de falar com a nossa equipe.',
    'contato.whats.botao': 'Conversar pelo WhatsApp',
    'contato.whats.rotulo': 'Conversar com a SUPER pelo WhatsApp (abre em nova aba)',
    'contato.insta.nome': 'Instagram',
    'contato.insta.texto': 'Projetos recentes e os bastidores do nosso dia a dia.',
    'contato.email.nome': 'E-mail',
    'contato.email.texto': 'Para propostas, parcerias e outros assuntos.',
    'contato.atendimento.nome': 'Atendimento',
    'contato.atendimento.texto': 'Online para todo o Brasil.',
    'contato.atendimento.horario': 'Horário comercial',

    'contato.depois.titulo': '<span>Você chama.</span><br><span>A gente entende.</span><br><span>Você recebe um caminho.</span>',
    'contato.depois.texto': 'Veja o que acontece depois que você entra em contato.',
    'contato.etapa1.titulo': 'Você conta o que precisa',
    'contato.etapa1.texto': 'Pelo formulário ou pelo WhatsApp. Não precisa ter tudo definido: algumas linhas já bastam.',
    'contato.etapa2.titulo': 'A gente analisa',
    'contato.etapa2.texto': 'Olhamos a sua marca, os seus canais e o que você contou, e vemos quais soluções fazem sentido.',
    'contato.etapa3.titulo': 'Você recebe um caminho',
    'contato.etapa3.texto': 'Em até 24h respondemos com um primeiro direcionamento e, se fizer sentido, marcamos uma conversa.',
    'contato.prazo': 'Respondemos em até 24h depois do envio.',

    'contato.faq.titulo': 'Antes de começar, algumas respostas.',
    'contato.faq.1.p': 'Quanto custa contratar a SUPER?',
    'contato.faq.1.r': 'Depende do que o seu negócio precisa. Primeiro entendemos a demanda e depois enviamos uma proposta com escopo e valor, sem compromisso.',
    'contato.faq.2.p': 'A SUPER atende empresas de pequeno porte?',
    'contato.faq.2.r': 'Sim. Atendemos desde quem está começando até empresas que querem crescer no digital, além de marcas pessoais.',
    'contato.faq.3.p': 'Preciso saber exatamente qual serviço contratar?',
    'contato.faq.3.r': 'Não. Você conta o que quer alcançar e a gente indica o que faz sentido para o seu momento.',
    'contato.faq.4.p': 'A SUPER atende empresas de outras cidades e estados?',
    'contato.faq.4.r': 'Sim. Nosso atendimento é online, e trabalhamos com empresas de todo o Brasil.',
    'contato.faq.5.p': 'Como funciona o primeiro contato?',
    'contato.faq.5.r': 'Você manda uma mensagem pelo formulário ou pelo WhatsApp. Em até 24h respondemos para entender melhor o projeto e combinar os próximos passos.',

    // ===== Aviso e painel de cookies (cookies.js, todas as páginas) =====
    'cookies.aviso.rotulo': 'Aviso de cookies',
    'cookies.aviso.titulo': 'Sua privacidade importa',
    'cookies.aviso.texto': 'Usamos cookies essenciais para o site funcionar. Com a sua permissão, também podemos usar cookies de análise e de publicidade para entender como o site é usado e medir nossas campanhas. Saiba mais na <a href="privacidade.html">Política de Privacidade</a>.',
    'cookies.aceitar': 'Aceitar todos',
    'cookies.rejeitar': 'Rejeitar opcionais',
    'cookies.personalizar': 'Personalizar',
    'cookies.painel.titulo': 'Preferências de cookies',
    'cookies.painel.texto': 'Escolha quais categorias você permite. Os cookies essenciais ficam sempre ativos, porque o site precisa deles para funcionar. Você pode mudar sua escolha quando quiser em “Preferências de cookies”, no rodapé.',
    'cookies.fechar': 'Fechar',
    'cookies.sempre': 'Sempre ativos',
    'cookies.essenciais.titulo': 'Essenciais',
    'cookies.essenciais.texto': 'Necessários para o site funcionar, como lembrar o idioma escolhido e as suas preferências de cookies. Ficam guardados no seu próprio navegador.',
    'cookies.analiticos.titulo': 'Analíticos',
    'cookies.analiticos.texto': 'Google Analytics: mostra, de forma agregada, como os visitantes navegam e interagem com as páginas, para melhorarmos o site.',
    'cookies.publicidade.titulo': 'Publicidade',
    'cookies.publicidade.texto': 'Meta Pixel (Facebook e Instagram): mede os resultados das nossas campanhas e a efetividade dos anúncios.',
    'cookies.salvar': 'Salvar preferências',

    // ===== Política de Privacidade (privacidade.html) =====
    // O texto em português da política fica no próprio privacidade.html (chave privacidade.conteudo)
    'meta.privacidade.titulo': 'Política de Privacidade | SUPER Soluções Digitais',
    'meta.privacidade.descricao': 'Saiba como a SUPER Soluções Digitais coleta, utiliza, armazena e protege os dados pessoais de visitantes, clientes e parceiros.',
    'privacidade.titulo': 'Política de Privacidade',
    'privacidade.data': 'Última atualização: 07 de novembro de 2026',
    'privacidade.relacionado': 'Consulte também os <a href="termos.html">Termos de Uso</a>.',

    // ===== Termos de Uso (termos.html) =====
    // O texto em português dos termos e do índice fica no próprio termos.html (chaves termos.conteudo e termos.indice)
    'meta.termos.titulo': 'Termos de Uso | SUPER Soluções Digitais',
    'meta.termos.descricao': 'Consulte os Termos de Uso da SUPER Soluções Digitais e conheça as condições para utilização do nosso site e canais digitais.',
    'termos.titulo': 'Termos de Uso',
    'termos.data': 'Última atualização: 07 de novembro de 2026',
    'termos.indice.titulo': 'Nesta página',

    // Página Soluções (solucoes.html)
    'meta.solucoes.titulo': 'Soluções | SUPER Soluções Digitais',
    'meta.solucoes.descricao': 'Branding, estratégia, audiovisual, performance e tecnologia trabalhando pelo mesmo objetivo: a evolução do seu negócio. Atendimento online em todo o Brasil.',
    'so.hero.titulo': 'Sua empresa está <em class="selecao">crescendo</em><br>ou apenas funcionando?',
    'so.hero.texto': 'Identificamos gargalos, encontramos oportunidades e desenvolvemos soluções para negócios que querem ir além.',
    'so.hero.cta': 'Descubra o que<br>seu negócio precisa',
    'so.hero.cta-rotulo': 'Descubra o que seu negócio precisa: falar com a SUPER no WhatsApp (abre em nova aba)',
    'so.prob.titulo': 'Talvez o problema não seja <span class="selecao">falta de esforço.</span>',
    'so.prob.texto': 'Você trabalha, investe, atende clientes e mantém sua empresa funcionando. Mas será que tudo está caminhando como poderia?',
    'so.prob.1': 'Sua empresa oferece bons produtos, mas <strong>a comunicação não transmite esse valor.</strong>',
    'so.prob.2': 'Você publica nas redes sociais, mas <strong>não consegue transformar presença em oportunidades.</strong>',
    'so.prob.3': 'Seu negócio cresceu, mas <strong>sua identidade visual não acompanhou essa evolução.</strong>',
    'so.prob.4': 'Seus clientes chegam quase sempre por indicação e <strong>você ainda depende disso para vender.</strong>',
    'so.prob.5': 'Seus concorrentes oferecem produtos parecidos, mas <strong>parecem mais estruturados no digital.</strong>',
    'so.prob.6': 'As pessoas <strong>têm dificuldade para encontrar informações básicas</strong> sobre a sua empresa.',
    'so.prob.7': 'Você investe em anúncios, mas <strong>não existe uma estratégia comercial bem definida</strong> por trás deles.',
    'so.prob.fechamento1': 'Cada negócio tem seus próprios desafios.',
    'so.prob.fechamento2': 'O primeiro passo é entender o&nbsp;que <span class="selecao">realmente precisa mudar.</span>',
    'so.esp.titulo': 'Um negócio tem diferentes necessidades.<br><strong>Nós temos <span class="selecao">diferentes formas</span> de atuar.</strong>',
    'so.esp.texto': 'Reunimos estratégia, criatividade, comunicação, tecnologia e performance para desenvolver soluções alinhadas ao momento e aos objetivos de cada negócio.',
    'so.esp.nav': 'Especialidades',
    'so.esp.servicos': 'Principais serviços:',
    'so.esp.1.nome': 'Branding &amp; Design',
    'so.esp.1.curto': 'Branding &amp; Design',
    'so.esp.1.titulo': 'Sua empresa pode ser boa. Mas o mercado consegue perceber isso?',
    'so.esp.1.texto': 'Uma marca comunica antes mesmo de alguém experimentar o que você vende. Construímos identidades e materiais visuais que ajudam sua empresa a transmitir valor, conquistar reconhecimento e se apresentar com mais consistência.',
    'so.esp.1.servicos': '<li>Criação de identidade visual</li><li>Rebranding e reposicionamento de marca</li><li>Design para redes sociais</li><li>Peças publicitárias e comerciais</li><li>Materiais institucionais</li><li>Direção de arte e campanhas</li>',
    'so.esp.1.cta': 'Conversar sobre minha marca',
    'so.esp.1.legenda': 'Rebranding',
    'so.esp.1.foto1': 'Identidade visual da Joias DLuz: o logotipo sobre a foto de uma mão com anéis',
    'so.esp.1.foto2': 'Símbolo da CME Construções Modulares em blocos de concreto',
    'so.esp.2.nome': 'Estratégia &amp; Social Media',
    'so.esp.2.curto': 'Estratégia &amp; Social',
    'so.esp.2.titulo': 'Estar presente nas redes não significa estar bem posicionado.',
    'so.esp.2.texto': 'Uma presença digital precisa ter intenção. Planejamos a comunicação da sua empresa, organizamos os conteúdos e construímos uma presença coerente com a sua marca, o seu público e os seus objetivos.',
    'so.esp.2.servicos': '<li>Planejamento estratégico</li><li>Gestão de redes sociais</li><li>Planejamento de conteúdo</li><li>Criação de publicações</li><li>Organização da comunicação digital</li><li>Estratégia de posicionamento</li>',
    'so.esp.2.cta': 'Organizar minha comunicação',
    'so.esp.2.plano': 'Planejamento do mês',
    'so.esp.2.pilar1': 'Autoridade',
    'so.esp.2.pilar2': 'Relacionamento',
    'so.esp.2.pilar3': 'Oferta',
    'so.esp.3.nome': 'Audiovisual',
    'so.esp.3.curto': 'Audiovisual',
    'so.esp.3.titulo': 'Existem coisas que uma imagem estática não consegue contar.',
    'so.esp.3.texto': 'Vídeos aproximam, demonstram e despertam interesse. Produzimos conteúdos audiovisuais que apresentam produtos, serviços, marcas e campanhas de um jeito mais envolvente e profissional.',
    'so.esp.3.servicos': '<li>Produção de vídeos comerciais</li><li>Captação de imagens</li><li>Reels e vídeos para redes sociais</li><li>Vídeos institucionais</li><li>Edição e pós-produção</li><li>Conteúdos para campanhas e lançamentos</li>',
    'so.esp.3.cta': 'Planejar um projeto audiovisual',
    'so.esp.3.foto': 'Trecho do vídeo “A vida acontece nos dias comuns”, sobre o cotidiano de uma cidade do interior',
    'so.esp.4.nome': 'Performance &amp; Tráfego Pago',
    'so.esp.4.curto': 'Performance',
    'so.esp.4.titulo': 'Não basta alcançar pessoas. É preciso criar oportunidades.',
    'so.esp.4.texto': 'Anunciar sem direção pode significar investimento desperdiçado. Estruturamos campanhas e estratégias de aquisição para aproximar a sua empresa de pessoas com potencial de se tornarem clientes.',
    'so.esp.4.servicos': '<li>Gestão de tráfego pago</li><li>Meta Ads</li><li>Google Ads</li><li>Planejamento de campanhas</li><li>Estratégias de aquisição</li><li>Monitoramento e otimização de anúncios</li><li>Geração de leads e oportunidades comerciais</li>',
    'so.esp.4.cta': 'Estruturar minhas campanhas',
    'so.esp.4.funil1': 'Alcance',
    'so.esp.4.funil2': 'Interesse',
    'so.esp.4.funil3': 'Contato',
    'so.esp.4.funil4': 'Oportunidade',
    'so.esp.4.funil-nota': 'Monitorar, ajustar, repetir.',
    'so.esp.5.nome': 'Tecnologia &amp; Desenvolvimento',
    'so.esp.5.curto': 'Tecnologia',
    'so.esp.5.titulo': 'Sua empresa também precisa funcionar bem no digital.',
    'so.esp.5.texto': 'Desenvolvemos experiências e ferramentas digitais que facilitam o acesso à sua empresa, organizam processos e criam novas possibilidades para apresentar, vender e oferecer seus serviços.',
    'so.esp.5.servicos': '<li>Sites institucionais</li><li>Landing pages</li><li>Catálogos digitais</li><li>E-commerce</li><li>Sistemas e plataformas</li><li>Produtos digitais</li><li>SaaS e soluções personalizadas</li>',
    'so.esp.5.cta': 'Tirar meu projeto do papel',
    'so.esp.5.legenda': 'Web Design',
    'so.esp.5.video': 'Navegação pelo site Sabores e Saberes do Curimataú',
    'so.perfis.titulo': 'Cada negócio está em um momento.<br><strong>Cada momento exige <span class="selecao">uma solução.</span></strong>',
    'so.perfis.1.titulo': 'Empresas em operação',
    'so.perfis.1.texto': 'Negócios que precisam organizar a presença digital, fortalecer a marca e melhorar a comunicação.',
    'so.perfis.2.titulo': 'Negócios em crescimento',
    'so.perfis.2.texto': 'Empresas que já têm estrutura, mas precisam evoluir a comunicação, ampliar a presença e encontrar novas oportunidades.',
    'so.perfis.3.titulo': 'Novos negócios',
    'so.perfis.3.texto': 'Marcas que estão começando e precisam construir uma presença profissional desde o início.',
    'so.perfis.4.titulo': 'Profissionais e marcas pessoais',
    'so.perfis.4.texto': 'Pessoas que querem fortalecer o posicionamento, comunicar o próprio trabalho e construir autoridade no mercado.',
    'so.perfis.nota': 'Esses perfis ajudam a explicar, não a limitar. <strong>Cada projeto é avaliado pela realidade e pela necessidade de quem chega até nós.</strong>',
    'so.metodo.titulo': 'Antes de executar,<br><strong><span class="selecao">precisamos entender.</span></strong>',
    'so.metodo.texto': 'Não acreditamos em soluções prontas para problemas diferentes. Cada projeto começa com uma compreensão real do negócio e evolui a partir de decisões bem direcionadas.',
    'so.metodo.1.titulo': 'Diagnóstico e direcionamento',
    'so.metodo.1.texto': 'Entendemos o seu negócio, o público e os números, e definimos as prioridades e o caminho mais adequado.',
    'so.metodo.2.titulo': 'Planejamento',
    'so.metodo.2.texto': 'Transformamos o caminho em um plano de ação, com escopo, etapas, responsáveis e prazos.',
    'so.metodo.3.titulo': 'Execução',
    'so.metodo.3.texto': 'Nossa equipe desenvolve e coloca no ar o que foi planejado, e você acompanha da concepção à entrega.',
    'so.metodo.4.titulo': 'Acompanhamento e evolução',
    'so.metodo.4.texto': 'Medimos os resultados, ajustamos o que não funciona e investimos no que traz retorno.',
    'so.int.titulo': 'As melhores soluções<br>nem sempre trabalham<br>sozinhas.',
    'so.int.texto1': 'Uma marca pode precisar de uma identidade mais forte, uma comunicação organizada, vídeos que apresentem seus produtos e campanhas que ampliem seu alcance. Tudo isso pode fazer parte de uma mesma estratégia.',
    'so.int.texto2': 'Na SUPER, nossas especialidades podem atuar individualmente ou em conjunto, de acordo com o que cada negócio realmente precisa.',
    'so.int.destaque': 'Você não precisa contratar tudo.<br><strong>Precisa começar pelo <span class="selecao">que faz sentido.</span></strong>',
    'so.faq.titulo': 'Antes de começar, algumas respostas.',
    'so.faq.1.p': 'A SUPER atende empresas de qualquer segmento?',
    'so.faq.1.r': 'Sim. Trabalhamos com diferentes segmentos e avaliamos cada projeto de acordo com as suas características, necessidades e objetivos.',
    'so.faq.2.p': 'Preciso contratar todas as especialidades?',
    'so.faq.2.r': 'Não. Você pode contratar uma especialidade individualmente ou desenvolver um projeto que envolva diferentes áreas.',
    'so.faq.3.p': 'E se eu não souber exatamente do que minha empresa precisa?',
    'so.faq.3.r': 'Não tem problema. Nosso primeiro passo é entender o cenário e identificar quais soluções fazem sentido para o seu negócio.',
    'so.faq.4.p': 'A SUPER atende empresas de outras cidades?',
    'so.faq.4.r': 'Sim. Nosso atendimento é online, e trabalhamos com projetos em todo o Brasil.',
    'so.faq.5.p': 'Como funciona o processo de contratação?',
    'so.faq.5.r': 'Tudo começa com uma conversa para entendermos a sua necessidade. A partir disso, avaliamos o projeto, definimos o escopo e apresentamos uma proposta.',
    'so.faq.6.p': 'Os projetos são personalizados?',
    'so.faq.6.r': 'Sim. Cada proposta considera o contexto, as necessidades e os objetivos de cada negócio.',
    'so.faq.7.p': 'A SUPER trabalha com projetos pontuais e contratos mensais?',
    'so.faq.7.r': 'Sim. O formato depende da especialidade, do escopo e da necessidade do projeto.',
    'so.cta.linha1': 'Vamos descobrir o que está',
    'so.cta.linha2': 'travando o seu crescimento?',
    'so.cta.texto': 'Conte o que você vende e onde quer chegar. Respondemos em até 24h com um primeiro caminho, sem compromisso.',
    'so.cta.botao': 'Falar no WhatsApp agora',
    'so.cta.rotulo': 'Falar no WhatsApp agora (abre em nova aba)',
    // link do botão: o número do site + a mensagem pronta, já codificada (encodeURIComponent)
    'so.cta.link': 'https://wa.me/5583981665363?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Super%20e%20quero%20entender%20como%20voc%C3%AAs%20podem%20ajudar%20o%20meu%20neg%C3%B3cio.',
    'so.cta.reforco': 'Não precisa chegar com tudo pronto.<br>A gente começa entendendo as perguntas.',
    'so.cta.form': 'Prefere escrever? Use o formulário de contato'
  },

  en: {
    'meta.titulo': 'Super Soluções Digitais | High-Performance Marketing',
    'meta.descricao': 'Strategy, design and performance in a single team.',

    'idioma.seletor': 'Select language',

    'menu.rotulo': 'Main',
    'menu.inicio': 'Home',
    'menu.sobre': 'About',
    'menu.solucoes': 'Solutions',
    'menu.portfolio': 'Portfolio',
    'menu.contato': 'Contact',
    'topo.complemento': 'digital<br>solutions',

    'hero.titulo': 'Transform Your Business with<br><strong><em>High-Performance</em> Marketing</strong>',
    'hero.caixa': '<strong>Complete solutions</strong> in digital marketing, design and performance to scale your business.',
    'hero.cta': 'I want to attract<br>more customers!',

    'faixa.clientes': '+300 clients served',
    'faixa.faturamento': '+R$ 2 million in revenue from performance projects',
    'faixa.anos': '+6 years in the market',

    'sobre.titulo': 'We don’t do marketing.<br><span>We build growth machines.</span>',
    'sobre.texto': 'Super was born to solve a problem every company faces: <strong>beautiful marketing that doesn’t sell.</strong>',
    'sobre.destaque': 'We bring strategy, design and performance together in a single team, so that every piece, every campaign and every action works toward one goal: your results.',
    'sobre.botao': 'Talk to Super',
    'sobre.aviso': 'Click and talk to us on WhatsApp.',

    'carrossel.tipo': 'carousel',
    'carrossel.anterior': 'Previous',
    'carrossel.proximo': 'Next',

    'estrategia.chamada': 'Planning &amp;<br>brand positioning',
    'estrategia.titulo': 'strategy',
    'estrategia.texto': 'Social media +&nbsp;strategic planning +&nbsp;social media management +&nbsp;editorial calendar +&nbsp;authority content',

    'branding.chamada': 'Identity &amp;<br>brand perception',
    'branding.titulo': 'branding',
    'branding.texto': 'Visual identity +&nbsp;graphic design +&nbsp;art direction +&nbsp;corporate materials +&nbsp;visual communication',

    'audiovisual.chamada': 'Production &amp;<br>visual communication',
    'audiovisual.titulo': 'audiovisual',
    'audiovisual.texto': 'Video production +&nbsp;professional filming +&nbsp;editing +&nbsp;commercial videos +&nbsp;social media content',

    'tecnologia.chamada': 'Presence &amp;<br>digital solutions',
    'tecnologia.titulo': 'technology',
    'tecnologia.texto': 'Corporate websites +&nbsp;landing pages +&nbsp;e-commerce +&nbsp;digital products +&nbsp;SaaS +&nbsp;custom solutions',

    'performance.chamada': 'Results &amp;<br>digital growth',
    'performance.titulo': 'performance',
    'performance.texto': 'Social media +&nbsp;campaigns +&nbsp;traffic management +&nbsp;authority content +&nbsp;lead generation',

    'solucao.titulo': 'A complete operation, from<br>diagnosis to sales.',
    'solucao.texto1': 'Your company doesn’t need to hire several professionals to have a complete, strategic, results-driven marketing operation.',
    'solucao.texto2': 'Super brings strategy, branding, audiovisual, performance and technology together in a single partnership, with everything your business needs to grow.',
    'solucao.cta': 'I want<br>results.',
    'solucao.cta-rotulo': 'I want results: chat on WhatsApp',

    'clientes.titulo': 'Companies that trusted our work.',

    'feedbacks.titulo': '<span>See the feedback</span> from some<br>of Super’s partner<br>professionals.',
    'feedbacks.texto': 'Companies, personal brands and infoproducers who put their project in our hands.',
    'feedbacks.dica': 'Tap a photo to see the feedback',
    'feedbacks.rotulo': 'Client feedback',
    'feedbacks.tocar': 'Play feedback audio',
    'feedbacks.pausar': 'Pause feedback audio',

    'portfolio.rotulo': 'Portfolio',
    'portfolio.botao': 'See full portfolio',

    'processos.titulo': '<span>Defined processes.</span><br><span>Transparent communication.</span><br><span>Tracked results.</span>',
    'processos.texto': 'From the first diagnosis to delivery, every stage has defined goals, deadlines and owners. You follow the project’s progress and know what is being done and what comes next. No improvising, no noise and no surprises.',

    'cta.linha1': 'Shall we build your',
    'cta.linha2': 'growth machine?',
    'cta.rotulo': 'I want to attract more customers: chat on WhatsApp',
    'rodape.rotulo': 'Footer',

    // ===== About page (sobre.html) =====
    'meta.sobre.titulo': 'About | Super Digital Solutions',
    'meta.sobre.descricao': 'Meet Super and its founder: an operation designed to make brands grow.',

    'pgsobre.chamada': 'More than an agency.',
    'pgsobre.titulo': '<span class="pc-selecao">An operation designed</span><br><span class="pc-selecao">to make brands</span><br><span class="pc-selecao">grow.</span>',
    'pgsobre.apoio': 'We’re not here just to make your brand show up. We’re here to move it forward.',

    'pgsobre.quem.titulo': 'Who is Super?',
    'pgsobre.quem.texto1': 'SUPER Soluções Digitais is an agency that brings different digital specialties together in a single operation.',
    'pgsobre.quem.texto2': 'Our work ranges from building brand identity and positioning to developing digital platforms, audiovisual production and performance campaigns.',
    'pgsobre.quem.texto3': 'We work with companies and personal brands at different stages: from those just starting out who need to build a professional presence to businesses looking to reposition, strengthen their positioning and grow their results.',

    'pgsobre.numeros.rotulo': 'Super in numbers',
    'pgsobre.numero.anos': 'years of<br>experience',
    'pgsobre.numero.pilares': 'service<br>pillars',
    'pgsobre.numero.visao': 'integrated<br>view',
    'pgsobre.numero.clientes': 'clients<br>served',

    'pgsobre.fundador.etiqueta': 'Founder',
    'pgsobre.fundador.foto': 'Kayky Naydson, founder of Super',
    'pgsobre.fundador.bio1': 'My path in the digital market began with an interest in communication, technology and creativity. At a very young age, I became curious about the processes behind content production, building visual identities and communicating online.',
    'pgsobre.fundador.bio2': 'I started working at 12, had my first contact with design at 14 and, at 15, started my own business. What began as an interest in the creative field turned into a profession and, later, into building a company.',
    'pgsobre.fundador.bio3': 'Over more than six years of experience, I expanded my work into different areas of digital marketing, building knowledge in strategy, branding, audiovisual, performance and technology. This experience made one thing clear: consistent results take more than good one-off deliverables. They take planning, combined skills and goal-oriented execution.',
    'pgsobre.fundador.whats': 'Talk to me<br>directly',
    'pgsobre.fundador.whats-rotulo': 'Talk directly to Kayky on WhatsApp',
    'pgsobre.fundador.instagram-rotulo': 'Kayky’s Instagram: @kayky.naydson (opens in a new tab)',

    'pgsobre.atuacao.titulo': 'Wherever your brand is,<br>Super can reach it.',
    'pgsobre.atuacao.texto': 'Our work has already crossed regional borders, connecting Super with companies and projects across different parts of Brazil. With a digital operation and integrated solutions, we are ready to serve new markets and build partnerships throughout the country.',
    'pgsobre.atuacao.rotulo': 'States served by Super',
    'pgsobre.atuacao.df': 'Federal District',

    'pgsobre.cta.linha1': 'Ready to move your brand',
    'pgsobre.cta.linha2': 'forward for real?',

    // ===== Portfolio page (portfolio.html) =====
    'meta.portfolio.titulo': 'Portfolio | SUPER Digital Solutions',
    'meta.portfolio.descricao': 'See SUPER\'s projects: creatives, branding, websites and more. Explore by area.',
    'pa.titulo': 'Portfolio',
    'pa.subtitulo': 'What does your brand need? Explore by area.',
    'pa.rotulo': 'Portfolio categories',
    'pa.anterior': 'Previous',
    'pa.proximo': 'Next',
    'pa.de': 'of',
    'pa.inspecionar': 'Inspect',
    'pf.todos': 'All',
    // category pages (categoria.html); each category's and project's texts live in projetos.js
    'ar.voltar': 'Back to portfolio',
    'ar.projetos': 'Projects',
    'ar.cta.botao': 'I want to know more',
    'ar.outras': 'See other categories',
    'ar.fechar': 'Close',
    'ar.site': 'See it live',
    'cat.filtros': 'Filter projects by service',
    // Performance section and case pages (case.html); each case's texts live in projetos.js
    'pe.titulo': 'Performance isn’t guesswork. It’s method.',
    'pe.subtitulo': 'See how diagnosis, strategy and follow-up turn into results.',
    'pe.rotulo': 'Performance cases',
    'pe.filtros': 'Filter cases',
    'pe.ver': 'See case',
    'cs.numeros': 'Key numbers',
    'cs.desafio': 'The challenge',
    'cs.fizemos': 'What we did',
    'cs.resultados': 'Results',
    'cs.antesdepois': 'Before and after',
    'cs.antes': 'Before',
    'cs.depois': 'After',
    'cs.cta.titulo': 'Want results like these?',
    'cs.outros': 'See other cases',
    // project sheet (folha-projeto.js)
    'fp.fechar': 'Close project',
    'fp.perfil': 'Super',
    'fp.ferramentas': 'Tools',
    'fp.compartilhar': 'Share',
    'fp.instagram': 'Instagram',
    'fp.orcamento': 'Get a quote',
    'fp.copiado': 'Link copied!',
    'fp.sobre': 'About the project',
    'fp.rod.ferramentas': 'Tools',
    'fp.rod.campos': 'Creative fields',
    'fp.rod.tags': 'Tags',
    'fp.cta': 'Liked it? Let\'s create yours.',
    'fp.cta.botao': 'I want my project',
    'fp.mais': 'More projects in',
    'fp.direitos': '© Super Soluções Digitais. All rights reserved.',

    // ===== Contact page (contato.html) =====
    'meta.contato.titulo': 'Contact | SUPER Digital Solutions',
    'meta.contato.descricao': 'Talk to SUPER through the form, WhatsApp, Instagram or email. We reply within 24 hours.',

    'contato.falar.titulo': 'Shall we talk about<br>your next project?',
    'contato.falar.texto': 'Fill in the form or message us on WhatsApp. Tell us what you sell and where you want to go: we reply within 24 hours.',

    'contato.form.rotulo': 'Contact form',
    'contato.form.nome': 'Name',
    'contato.form.nome.ph': 'What should we call you?',
    'contato.form.whats': 'WhatsApp',
    'contato.form.whats.ph': 'Your number with area code',
    'contato.form.empresa': 'Company or brand <small>(optional)</small>',
    'contato.form.empresa.ph': 'Your company or brand name',
    'contato.form.servico': 'What do you need?',
    'contato.form.servico.escolha': 'Select an option',
    'contato.form.servico.estrategia': 'Strategy &amp; Social Media',
    'contato.form.servico.audiovisual': 'Video',
    'contato.form.servico.branding': 'Branding &amp; Design',
    'contato.form.servico.performance': 'Performance &amp; Paid Traffic',
    'contato.form.servico.tecnologia': 'Technology &amp; Development',
    'contato.form.servico.naosei': 'I’m not sure yet',
    'contato.form.mensagem': 'Your message <small>(optional)</small>',
    'contato.form.mensagem.ph': 'E.g.: I want to refresh my store’s identity and sell more on Instagram.',
    'contato.form.enviar': 'Send my request',
    'contato.form.enviando': 'Sending...',
    'contato.form.erro.nome': 'Please tell us what we should call you.',
    'contato.form.erro.whats': 'Please enter a valid WhatsApp number, including the area code.',
    'contato.form.sucesso': 'Message sent! We’ll reply within 24 hours on the WhatsApp number you gave us.',
    'contato.form.erro': 'We couldn’t send your message. Please check your details and try again.',
    'contato.form.privacidade': 'We only use your details to reply to you.',

    'contato.canais.rotulo': 'Contact channels',
    'contato.whats.nome': 'WhatsApp',
    'contato.whats.texto': 'The fastest way to reach our team.',
    'contato.whats.botao': 'Chat on WhatsApp',
    'contato.whats.rotulo': 'Chat with SUPER on WhatsApp (opens in a new tab)',
    'contato.insta.nome': 'Instagram',
    'contato.insta.texto': 'Recent projects and a look behind the scenes.',
    'contato.email.nome': 'Email',
    'contato.email.texto': 'For proposals, partnerships and other matters.',
    'contato.atendimento.nome': 'Service',
    'contato.atendimento.texto': 'Online, serving all of Brazil.',
    'contato.atendimento.horario': 'Business hours',

    'contato.depois.titulo': '<span>You reach out.</span><br><span>We listen.</span><br><span>You get a clear path.</span>',
    'contato.depois.texto': 'Here’s what happens after you get in touch.',
    'contato.etapa1.titulo': 'You tell us what you need',
    'contato.etapa1.texto': 'Through the form or on WhatsApp. You don’t need everything figured out: a few lines are enough.',
    'contato.etapa2.titulo': 'We take a look',
    'contato.etapa2.texto': 'We look at your brand, your channels and what you told us, and see which solutions make sense.',
    'contato.etapa3.titulo': 'You get a direction',
    'contato.etapa3.texto': 'Within 24 hours we reply with a first direction and, if it makes sense, we set up a call.',
    'contato.prazo': 'We reply within 24 hours of your message.',

    'contato.faq.titulo': 'Before we start, a few answers.',
    'contato.faq.1.p': 'How much does it cost to hire SUPER?',
    'contato.faq.1.r': 'It depends on what your business needs. First we understand the request, then we send a proposal with scope and price, no commitment.',
    'contato.faq.2.p': 'Does SUPER work with small businesses?',
    'contato.faq.2.r': 'Yes. We work with everyone from those just starting out to companies that want to grow online, plus personal brands.',
    'contato.faq.3.p': 'Do I need to know exactly which service to hire?',
    'contato.faq.3.r': 'No. You tell us what you want to achieve and we point out what makes sense for where you are now.',
    'contato.faq.4.p': 'Does SUPER work with companies in other cities and states?',
    'contato.faq.4.r': 'Yes. We work online, with companies from all over Brazil.',
    'contato.faq.5.p': 'How does the first contact work?',
    'contato.faq.5.r': 'You send a message through the form or on WhatsApp. Within 24 hours we reply to understand the project better and agree on next steps.',

    // ===== Cookie notice and panel (cookies.js, every page) =====
    'cookies.aviso.rotulo': 'Cookie notice',
    'cookies.aviso.titulo': 'Your privacy matters',
    'cookies.aviso.texto': 'We use essential cookies to make the site work. With your permission, we may also use analytics and advertising cookies to understand how the site is used and to measure our campaigns. Learn more in our <a href="privacidade.html">Privacy Policy</a>.',
    'cookies.aceitar': 'Accept all',
    'cookies.rejeitar': 'Reject optional',
    'cookies.personalizar': 'Customize',
    'cookies.painel.titulo': 'Cookie preferences',
    'cookies.painel.texto': 'Choose which categories you allow. Essential cookies are always on, because the site needs them to work. You can change your choice at any time under “Cookie preferences” in the footer.',
    'cookies.fechar': 'Close',
    'cookies.sempre': 'Always active',
    'cookies.essenciais.titulo': 'Essential',
    'cookies.essenciais.texto': 'Needed for the site to work, such as remembering your chosen language and your cookie preferences. They are stored in your own browser.',
    'cookies.analiticos.titulo': 'Analytics',
    'cookies.analiticos.texto': 'Google Analytics: shows, in aggregate, how visitors browse and interact with the pages, so we can improve the site.',
    'cookies.publicidade.titulo': 'Advertising',
    'cookies.publicidade.texto': 'Meta Pixel (Facebook and Instagram): measures the results of our campaigns and the effectiveness of our ads.',
    'cookies.salvar': 'Save preferences',

    // ===== Privacy Policy (privacidade.html) =====
    'meta.privacidade.titulo': 'Privacy Policy | SUPER Digital Solutions',
    'meta.privacidade.descricao': 'Learn how SUPER Soluções Digitais collects, uses, stores and protects the personal data of visitors, clients and partners.',
    'privacidade.titulo': 'Privacy Policy',
    'privacidade.data': 'Last updated: November 7, 2026',
    // English version of the policy. The Portuguese text is in privacidade.html.
    'privacidade.conteudo': `
      <p>SUPER Soluções Digitais values the privacy and protection of the personal data of its visitors, clients and partners. This Privacy Policy explains how we collect, use, store and protect the information provided through our website and communication channels.</p>
      <p>By using our website, you acknowledge that you are aware of the practices described in this policy.</p>

      <h2>1. Who we are</h2>
      <p>SUPER Soluções Digitais is an agency specialized in strategy, branding, audiovisual, performance and technology.</p>
      <ul>
        <li>Data controller: Kayky Naydson Santos Lima</li>
        <li>CNPJ (Brazilian company registration number): 56.670.943/0001-98</li>
        <li>Email for privacy matters: <a href="mailto:agenciasuper.br@gmail.com">agenciasuper.br@gmail.com</a></li>
        <li>Website hosting: StayCloud</li>
      </ul>
      <p>For questions, requests or matters related to privacy and the processing of personal data, please contact us at the email address above.</p>

      <h2>2. What data we collect</h2>
      <p>We may collect the following information when you use our website or contact us:</p>
      <ul>
        <li>Full name;</li>
        <li>Phone and WhatsApp number;</li>
        <li>Company or brand name;</li>
        <li>Service of interest;</li>
        <li>Information and messages you voluntarily send;</li>
        <li>Technical browsing data, such as IP address, browser, device, pages visited and interactions with the website.</li>
      </ul>
      <p>We may also collect information through cookies and similar technologies, according to your consent preferences.</p>

      <h2>3. How we use your data</h2>
      <p>The personal data collected may be used to:</p>
      <ul>
        <li>Respond to requests sent through the contact form;</li>
        <li>Contact you via WhatsApp or email;</li>
        <li>Understand the needs and goals of potential clients;</li>
        <li>Prepare commercial proposals and present solutions;</li>
        <li>Continue the relationship with clients and partners;</li>
        <li>Improve the browsing experience and the functioning of the website;</li>
        <li>Analyze the performance of marketing campaigns and actions;</li>
        <li>Comply with legal and regulatory obligations.</li>
      </ul>

      <h2>4. Data sharing</h2>
      <p>SUPER does not sell, trade or negotiate the personal data of its visitors, clients or partners.</p>
      <p>However, some information may be processed by technology providers necessary for our services to operate, such as:</p>
      <ul>
        <li>StayCloud: website hosting and infrastructure;</li>
        <li>Formspree: processing and forwarding of information submitted through forms;</li>
        <li>Google: browsing and performance analysis tools;</li>
        <li>Meta: measurement and advertising tools;</li>
        <li>WhatsApp, Gmail and Instagram: communication and customer service.</li>
      </ul>
      <p>Sharing only takes place when necessary for the corresponding purpose, subject to the applicable security and protection measures.</p>

      <h2>5. Cookies and tracking technologies</h2>
      <p>Our website uses cookies and similar technologies to improve the browsing experience, analyze performance and measure advertising campaigns.</p>
      <p>We may use:</p>
      <ul>
        <li>Essential cookies: necessary for the website to function properly;</li>
        <li>Analytics cookies: used to understand how visitors browse and interact with the pages;</li>
        <li>Advertising cookies: used to measure campaigns and understand the effectiveness of ads.</li>
      </ul>
      <p>The tools used include Google Analytics and Meta Pixel.</p>
      <p>Non-essential cookies must respect the visitor’s consent preferences. You can accept, reject or customize these technologies through the options available in the website’s cookie notice.</p>
      <p><button type="button" class="sp-btn-secundario pv-botao-cookies" data-acao="cookies">Manage cookie preferences</button></p>

      <h2>6. Storage and security</h2>
      <p>Personal data is stored and processed through technology services and tools used by SUPER, including external providers.</p>
      <p>We adopt reasonable technical and organizational measures to protect information against unauthorized access, loss, alteration, disclosure or misuse.</p>
      <p>Access to data is limited to the people and services that need this information to carry out their respective activities.</p>

      <h2>7. How long we keep your data</h2>
      <p>Personal data may be kept for the duration of the business relationship with the client or for as long as necessary to fulfill the purpose for which it was collected.</p>
      <p>After the relationship ends, some information may be retained for the period necessary to comply with legal, regulatory or contractual obligations or for the regular exercise of rights.</p>
      <p>When there is no longer a need for processing or storage, the data may be deleted or anonymized, in accordance with applicable law.</p>

      <h2>8. Data subject rights</h2>
      <p>Under the Brazilian General Data Protection Law (LGPD), you may request, as applicable:</p>
      <ul>
        <li>Confirmation that your data is being processed;</li>
        <li>Access to your personal information;</li>
        <li>Correction of incomplete, inaccurate or outdated data;</li>
        <li>Anonymization, blocking or deletion of unnecessary data or data processed in breach of the law;</li>
        <li>Information about the sharing of your data;</li>
        <li>Withdrawal of consent, when consent is the legal basis used;</li>
        <li>Deletion of data processed based on consent, subject to the legal retention cases.</li>
      </ul>
      <p>Requests may be sent to <a href="mailto:agenciasuper.br@gmail.com">agenciasuper.br@gmail.com</a>.</p>

      <h2>9. Third-party links and services</h2>
      <p>Our website may display links to external platforms, such as WhatsApp, Instagram and other services.</p>
      <p>When you access these platforms, you will be subject to their respective privacy policies and terms of use. SUPER does not directly control the data processing practices carried out by these services.</p>

      <h2>10. Updates to this policy</h2>
      <p>This Privacy Policy may be updated whenever necessary, due to changes in the services offered, the technologies used or applicable law.</p>
      <p>We recommend that you check this page periodically to keep up with any changes.</p>

      <h2>11. Contact</h2>
      <p>If you have questions or requests, or wish to exercise your rights related to the protection of personal data, please contact us:</p>
      <address class="pv-contato">
        <strong>SUPER Soluções Digitais</strong><br>
        Data controller: Kayky Naydson Santos Lima<br>
        CNPJ: 56.670.943/0001-98<br>
        Email: <a href="mailto:agenciasuper.br@gmail.com">agenciasuper.br@gmail.com</a>
      </address>`,
    'privacidade.relacionado': 'See also our <a href="termos.html">Terms of Use</a>.',

    // ===== Terms of Use (termos.html) =====
    'meta.termos.titulo': 'Terms of Use | SUPER Digital Solutions',
    'meta.termos.descricao': 'Read the Terms of Use of SUPER Soluções Digitais and learn the conditions for using our website and digital channels.',
    'termos.titulo': 'Terms of Use',
    'termos.data': 'Last updated: November 7, 2026',
    'termos.indice.titulo': 'On this page',
    'termos.indice': `
      <li><a href="#termos-1">Identification</a></li>
      <li><a href="#termos-2">Purpose of the website</a></li>
      <li><a href="#termos-3">Use of the website</a></li>
      <li><a href="#termos-4">Services and commercial proposals</a></li>
      <li><a href="#termos-5">Intellectual property</a></li>
      <li><a href="#termos-6">Portfolio and results</a></li>
      <li><a href="#termos-7">Third-party links and platforms</a></li>
      <li><a href="#termos-8">Availability and operation</a></li>
      <li><a href="#termos-9">Limitation of liability</a></li>
      <li><a href="#termos-10">Privacy and data protection</a></li>
      <li><a href="#termos-11">Changes to the terms</a></li>
      <li><a href="#termos-12">Governing law</a></li>
      <li><a href="#termos-13">Contact</a></li>`,
    // English version of the Terms of Use. The Portuguese text is in termos.html.
    'termos.conteudo': `
      <p>Welcome to the SUPER Soluções Digitais website. By accessing and using this website, you agree to these Terms of Use. We recommend that you read this document carefully before browsing or using our contact channels.</p>

      <h2 id="termos-1">1. Identification</h2>
      <p>This website is owned by and the responsibility of Kayky Naydson Santos Lima, registered under CNPJ (Brazilian company registration number) 56.670.943/0001-98, responsible for SUPER Soluções Digitais, hereinafter referred to as SUPER.</p>
      <p>To get in touch:<br>Email: <a href="mailto:agenciasuper.br@gmail.com">agenciasuper.br@gmail.com</a></p>

      <h2 id="termos-2">2. Purpose of the website</h2>
      <p>The purpose of the SUPER website is to present the agency, its services, projects, digital solutions and communication channels, and to allow interested parties to request information and commercial proposals.</p>
      <p>The information provided is institutional and informative in nature and does not, by itself, constitute a binding commercial proposal or a guarantee of engagement.</p>

      <h2 id="termos-3">3. Use of the website</h2>
      <p>By using this website, the visitor agrees to:</p>
      <ul>
        <li>Provide true and up-to-date information in the contact forms;</li>
        <li>Not use the website for illegal or unauthorized activities;</li>
        <li>Not attempt to access restricted areas, systems or information without authorization;</li>
        <li>Not take actions that compromise the security, stability or operation of the website;</li>
        <li>Not reproduce, distribute or misuse the content and materials made available.</li>
      </ul>
      <p>SUPER may restrict or interrupt access in cases of misuse, attempted security breaches or other conduct contrary to the law.</p>

      <h2 id="termos-4">4. Services and commercial proposals</h2>
      <p>SUPER offers solutions in the areas of strategy, branding, design, audiovisual, performance, digital marketing and technology.</p>
      <p>Engaging any service depends on alignment between the parties, definition of scope, commercial terms, deadlines and formalization through a proposal, contract or other applicable instrument.</p>
      <p>The prices, deadlines, deliverables and terms of each project will be defined individually, according to the needs and characteristics of the request.</p>
      <p>Submitting a request through the website does not represent automatic engagement, nor does it create any obligation for SUPER to provide services.</p>

      <h2 id="termos-5">5. Intellectual property</h2>
      <p>The texts, images, graphic elements, logos, visual identity, audiovisual materials, code, layouts and other content on this website are protected by applicable intellectual property law.</p>
      <p>Unless expressly authorized, it is not permitted to copy, reproduce, modify, distribute, sell or use these materials for your own purposes or those of third parties.</p>
      <p>The brands, images and materials of clients or partners that may be shown in the portfolio remain subject to the respective rights of their owners.</p>

      <h2 id="termos-6">6. Portfolio and results</h2>
      <p>The projects, cases, images and examples shown on the website are for demonstrative and institutional purposes.</p>
      <p>The results of previous work do not guarantee future results. The performance of digital strategies and actions may vary according to factors such as market, investment, competition, audience behavior, commercial conditions and the execution of the strategies.</p>

      <h2 id="termos-7">7. Third-party links and platforms</h2>
      <p>This website may contain links to external platforms and services, such as WhatsApp, Instagram and other tools.</p>
      <p>These services have their own terms of use, policies and operating conditions. SUPER does not fully control external platforms and is not responsible for changes, unavailability or practices adopted by their respective operators.</p>

      <h2 id="termos-8">8. Availability and operation</h2>
      <p>SUPER strives to keep the website available and working properly. However, it does not guarantee continuous availability or the absence of failures, interruptions, technical errors or unavailability resulting from maintenance, updates or external factors.</p>
      <p>SUPER may modify, suspend or discontinue website features and content whenever necessary.</p>

      <h2 id="termos-9">9. Limitation of liability</h2>
      <p>SUPER will not be liable for losses resulting from:</p>
      <ul>
        <li>Inappropriate or improper use of the website;</li>
        <li>Incorrect information provided by the visitor;</li>
        <li>Failures or unavailability of third-party services;</li>
        <li>Connection interruptions or technical problems beyond its control;</li>
        <li>Use of the website’s content in breach of these Terms of Use.</li>
      </ul>
      <p>This provision does not exclude liabilities that cannot be excluded under applicable law.</p>

      <h2 id="termos-10">10. Privacy and data protection</h2>
      <p>The collection and processing of personal data through this website follow the provisions of our <a href="privacidade.html">Privacy Policy</a>, which explains what information may be collected, for what purposes it is used and what the rights of data subjects are.</p>
      <p>When using forms and contact channels, visitors should also consult the <a href="privacidade.html">Privacy Policy</a> available on the website.</p>

      <h2 id="termos-11">11. Changes to the terms</h2>
      <p>SUPER may update these Terms of Use at any time, especially due to changes in its services, features, technologies or legal requirements.</p>
      <p>The most recent version will always be available on this page, together with its update date.</p>

      <h2 id="termos-12">12. Governing law</h2>
      <p>These Terms of Use are governed by the laws of the Federative Republic of Brazil.</p>
      <p>Any disputes shall be resolved in accordance with Brazilian law, subject to the applicable legal rules on jurisdiction and protection.</p>

      <h2 id="termos-13">13. Contact</h2>
      <p>If you have questions, requests or need clarification regarding these Terms of Use, please contact us:</p>
      <address class="pv-contato">
        <strong>SUPER Soluções Digitais</strong><br>
        Responsible: Kayky Naydson Santos Lima<br>
        CNPJ: 56.670.943/0001-98<br>
        Email: <a href="mailto:agenciasuper.br@gmail.com">agenciasuper.br@gmail.com</a>
      </address>
      <p class="pv-final">By continuing to use this website, you acknowledge that you are aware of the provisions of these Terms of Use.</p>`,

    // Solutions page (solucoes.html)
    'meta.solucoes.titulo': 'Solutions | SUPER Soluções Digitais',
    'meta.solucoes.descricao': 'Branding, strategy, video production, performance and technology working toward the same goal: the growth of your business. Online service across Brazil.',
    'so.hero.titulo': 'Is your business <em class="selecao">growing</em><br>or just running?',
    'so.hero.texto': 'We identify bottlenecks, find opportunities and build solutions for businesses that want to go further.',
    'so.hero.cta': 'Find out what<br>your business needs',
    'so.hero.cta-rotulo': 'Find out what your business needs: talk to SUPER on WhatsApp (opens in a new tab)',
    'so.prob.titulo': 'Maybe the problem isn’t <span class="selecao">a lack of effort.</span>',
    'so.prob.texto': 'You work, invest, serve customers and keep your company running. But is everything moving the way it could?',
    'so.prob.1': 'Your company offers good products, but <strong>its communication doesn’t convey that value.</strong>',
    'so.prob.2': 'You post on social media, but <strong>you can’t turn presence into opportunities.</strong>',
    'so.prob.3': 'Your business has grown, but <strong>your visual identity hasn’t kept up.</strong>',
    'so.prob.4': 'Your customers almost always come from referrals, and <strong>you still depend on that to sell.</strong>',
    'so.prob.5': 'Your competitors offer similar products, but <strong>seem better structured online.</strong>',
    'so.prob.6': 'People <strong>struggle to find basic information</strong> about your company.',
    'so.prob.7': 'You invest in ads, but <strong>there’s no well-defined sales strategy</strong> behind them.',
    'so.prob.fechamento1': 'Every business has its own challenges.',
    'so.prob.fechamento2': 'The first step is understanding what <span class="selecao">really needs to change.</span>',
    'so.esp.titulo': 'A business has different needs.<br><strong>We have <span class="selecao">different ways</span> to act.</strong>',
    'so.esp.texto': 'We bring together strategy, creativity, communication, technology and performance to build solutions aligned with each business’s moment and goals.',
    'so.esp.nav': 'Specialties',
    'so.esp.servicos': 'Main services:',
    'so.esp.1.nome': 'Branding &amp; Design',
    'so.esp.1.curto': 'Branding &amp; Design',
    'so.esp.1.titulo': 'Your company may be good. But can the market tell?',
    'so.esp.1.texto': 'A brand communicates before anyone tries what you sell. We build identities and visual materials that help your company convey value, earn recognition and present itself more consistently.',
    'so.esp.1.servicos': '<li>Visual identity design</li><li>Rebranding and brand repositioning</li><li>Social media design</li><li>Advertising and sales materials</li><li>Corporate materials</li><li>Art direction and campaigns</li>',
    'so.esp.1.cta': 'Talk about my brand',
    'so.esp.1.legenda': 'Rebranding',
    'so.esp.1.foto1': 'Joias DLuz visual identity: the logo over a photo of a hand wearing rings',
    'so.esp.1.foto2': 'CME Construções Modulares symbol made of concrete blocks',
    'so.esp.2.nome': 'Strategy &amp; Social Media',
    'so.esp.2.curto': 'Strategy &amp; Social',
    'so.esp.2.titulo': 'Being on social media doesn’t mean being well positioned.',
    'so.esp.2.texto': 'A digital presence needs intention. We plan your company’s communication, organize your content and build a presence that fits your brand, your audience and your goals.',
    'so.esp.2.servicos': '<li>Strategic planning</li><li>Social media management</li><li>Content planning</li><li>Post creation</li><li>Digital communication organization</li><li>Positioning strategy</li>',
    'so.esp.2.cta': 'Organize my communication',
    'so.esp.2.plano': 'Monthly plan',
    'so.esp.2.pilar1': 'Authority',
    'so.esp.2.pilar2': 'Relationship',
    'so.esp.2.pilar3': 'Offer',
    'so.esp.3.nome': 'Video Production',
    'so.esp.3.curto': 'Video',
    'so.esp.3.titulo': 'Some things a still image just can’t tell.',
    'so.esp.3.texto': 'Videos bring people closer, show how things work and spark interest. We produce video content that presents products, services, brands and campaigns in a more engaging and professional way.',
    'so.esp.3.servicos': '<li>Commercial video production</li><li>Image capture</li><li>Reels and social media videos</li><li>Corporate videos</li><li>Editing and post-production</li><li>Content for campaigns and launches</li>',
    'so.esp.3.cta': 'Plan a video project',
    'so.esp.3.foto': 'Excerpt from the video “A vida acontece nos dias comuns” (Life happens on ordinary days), about everyday life in a small town',
    'so.esp.4.nome': 'Performance &amp; Paid Traffic',
    'so.esp.4.curto': 'Performance',
    'so.esp.4.titulo': 'Reaching people isn’t enough. You need to create opportunities.',
    'so.esp.4.texto': 'Advertising without direction can mean wasted investment. We structure campaigns and acquisition strategies to bring your company closer to people with the potential to become customers.',
    'so.esp.4.servicos': '<li>Paid traffic management</li><li>Meta Ads</li><li>Google Ads</li><li>Campaign planning</li><li>Acquisition strategies</li><li>Ad monitoring and optimization</li><li>Lead and sales opportunity generation</li>',
    'so.esp.4.cta': 'Structure my campaigns',
    'so.esp.4.funil1': 'Reach',
    'so.esp.4.funil2': 'Interest',
    'so.esp.4.funil3': 'Contact',
    'so.esp.4.funil4': 'Opportunity',
    'so.esp.4.funil-nota': 'Monitor, adjust, repeat.',
    'so.esp.5.nome': 'Technology &amp; Development',
    'so.esp.5.curto': 'Technology',
    'so.esp.5.titulo': 'Your company also needs to work well online.',
    'so.esp.5.texto': 'We develop digital experiences and tools that make your company easier to reach, organize processes and open new ways to present, sell and deliver your services.',
    'so.esp.5.servicos': '<li>Corporate websites</li><li>Landing pages</li><li>Digital catalogs</li><li>E-commerce</li><li>Systems and platforms</li><li>Digital products</li><li>SaaS and custom solutions</li>',
    'so.esp.5.cta': 'Get my project off the ground',
    'so.esp.5.legenda': 'Web Design',
    'so.esp.5.video': 'Browsing the Sabores e Saberes do Curimataú website',
    'so.perfis.titulo': 'Every business is at a different moment.<br><strong>Every moment calls for <span class="selecao">a solution.</span></strong>',
    'so.perfis.1.titulo': 'Established companies',
    'so.perfis.1.texto': 'Businesses that need to organize their digital presence, strengthen their brand and improve their communication.',
    'so.perfis.2.titulo': 'Growing businesses',
    'so.perfis.2.texto': 'Companies that already have a structure but need to evolve their communication, expand their presence and find new opportunities.',
    'so.perfis.3.titulo': 'New businesses',
    'so.perfis.3.texto': 'Brands that are just starting and need to build a professional presence from day one.',
    'so.perfis.4.titulo': 'Professionals and personal brands',
    'so.perfis.4.texto': 'People who want to strengthen their positioning, communicate their work and build authority in the market.',
    'so.perfis.nota': 'These profiles help explain, not limit. <strong>Every project is evaluated based on the reality and needs of whoever comes to us.</strong>',
    'so.metodo.titulo': 'Before we execute,<br><strong><span class="selecao">we need to understand.</span></strong>',
    'so.metodo.texto': 'We don’t believe in ready-made solutions for different problems. Every project starts with a real understanding of the business and evolves through well-directed decisions.',
    'so.metodo.1.titulo': 'Diagnosis and direction',
    'so.metodo.1.texto': 'We understand your business, audience and numbers, and set the priorities and the best path.',
    'so.metodo.2.titulo': 'Planning',
    'so.metodo.2.texto': 'We turn the path into an action plan, with scope, steps, owners and deadlines.',
    'so.metodo.3.titulo': 'Execution',
    'so.metodo.3.texto': 'Our team builds and launches what was planned, and you follow along from concept to delivery.',
    'so.metodo.4.titulo': 'Monitoring and evolution',
    'so.metodo.4.texto': 'We measure results, fix what isn’t working and invest in what pays off.',
    'so.int.titulo': 'The best solutions<br>don’t always<br>work alone.',
    'so.int.texto1': 'A brand may need a stronger identity, organized communication, videos that present its products and campaigns that expand its reach. All of that can be part of the same strategy.',
    'so.int.texto2': 'At SUPER, our specialties can work individually or together, depending on what each business really needs.',
    'so.int.destaque': 'You don’t need to hire everything.<br><strong>You need to start with <span class="selecao">what makes sense.</span></strong>',
    'so.faq.titulo': 'Before we start, a few answers.',
    'so.faq.1.p': 'Does SUPER work with companies in any industry?',
    'so.faq.1.r': 'Yes. We work with different industries and evaluate each project according to its characteristics, needs and goals.',
    'so.faq.2.p': 'Do I need to hire every specialty?',
    'so.faq.2.r': 'No. You can hire a single specialty or develop a project that involves different areas.',
    'so.faq.3.p': 'What if I don’t know exactly what my company needs?',
    'so.faq.3.r': 'That’s fine. Our first step is to understand the situation and identify which solutions make sense for your business.',
    'so.faq.4.p': 'Does SUPER work with companies in other cities?',
    'so.faq.4.r': 'Yes. Our service is online and we take on projects all across Brazil.',
    'so.faq.5.p': 'How does the hiring process work?',
    'so.faq.5.r': 'It all starts with a conversation so we can understand your needs. From there, we evaluate the project, define the scope and present a proposal.',
    'so.faq.6.p': 'Are the projects customized?',
    'so.faq.6.r': 'Yes. Each proposal takes into account the context, needs and goals of each business.',
    'so.faq.7.p': 'Does SUPER work with one-off projects and monthly contracts?',
    'so.faq.7.r': 'Yes. The format depends on the specialty, the scope and the needs of the project.',
    'so.cta.linha1': 'Let’s find what’s',
    'so.cta.linha2': 'holding back your growth.',
    'so.cta.texto': 'Tell us what you sell and where you want to go. We reply within 24 hours with a first direction, no commitment.',
    'so.cta.botao': 'Chat on WhatsApp now',
    'so.cta.rotulo': 'Chat on WhatsApp now (opens in a new tab)',
    // link do botão em inglês: a mesma conversa, com a mensagem pronta em inglês (o ' virou %27)
    'so.cta.link': 'https://wa.me/5583981665363?text=Hi!%20I%20found%20Super%27s%20website%20and%20I%27d%20like%20to%20understand%20how%20you%20can%20help%20my%20business.',
    'so.cta.reforco': 'You don’t need to arrive with everything ready.<br>We start by understanding the questions.',
    'so.cta.form': 'Prefer to write? Use the contact form'
  }
};
