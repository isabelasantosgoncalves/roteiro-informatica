/* Roteiro de Informática · roteiro inicial (seed), foco profissional.
   Carregado na primeira vez (ou quando a versão do roteiro muda). Depois o roteiro vive no navegador e é editado pelo app. */
window.SEED = (() => {
const MS = p => 'https://learn.microsoft.com/pt-br/' + p;
const CC = p => 'https://code.claude.com/docs/en/' + p;
const MDN = p => 'https://developer.mozilla.org/pt-BR/docs/' + p;

// [num, titulo, objetivo, curso, link, estimativa, pratica_curta, pratica_longa, trilha, tipo]
const C = [
  { nome: 'Base geral', semanas: 1, objetivo: 'Revisão enxuta do técnico: o essencial de hardware, sistema operacional e redes.',
    marco: '', t: [
    ['0.1', 'Hardware essencial', 'Saber nomear e explicar CPU, RAM, armazenamento, placa-mãe e fonte, e o que cada defeito costuma causar.', 'Cisco NetAcad · IT Essentials', 'https://www.netacad.com/courses/it-essentials', 2, 'Listar 5 peças e 1 sintoma de defeito de cada', 'Montar uma tabela peça → função → sintoma de defeito → como testar', 'base'],
    ['0.2', 'Sistema operacional: o essencial', 'Entender processos, memória, sistema de arquivos, drivers e atualizações.', 'Cisco NetAcad · IT Essentials', 'https://www.netacad.com/courses/it-essentials', 2, 'Explicar com suas palavras processo, driver e partição', 'Abrir o Gerenciador de Tarefas e o Gerenciamento de Disco e descrever o que cada aba mostra', 'base'],
    ['0.3', 'Redes: TCP/IP, DNS, HTTP', 'Explicar o caminho de um acesso a um site: IP, máscara, gateway, DNS, porta e HTTP.', 'MDN · HTTP', MDN('Web/HTTP'), 2, 'Desenhar o caminho de uma requisição até um site', 'Desenhar o caminho + responder 5 questões sobre IP, DNS e portas', 'base']
  ]},
  { nome: 'Fundamentos de suporte técnico', semanas: 3, prioridade: true, objetivo: 'Preparar para entrevistas de suporte / help desk N1.',
    marco: 'Começar a se candidatar a vagas de suporte técnico e Jovem Aprendiz.', t: [
    ['1.1', 'Windows: contas, permissões, Gerenciador de Tarefas, Visualizador de Eventos', 'Resolver os problemas de Windows mais comuns de um N1 sem reinstalar nada.', 'Microsoft Learn · Gerenciamento do Windows', MS('windows/client-management/'), 3, 'Criar uma conta local padrão e achar 1 erro no Visualizador de Eventos', 'Criar conta, mudar permissão de uma pasta, encerrar um processo travado e documentar 2 eventos de erro', 'suporte'],
    ['1.2', 'Active Directory básico: usuários, grupos, redefinição de senha, GPO', 'Saber o que é domínio, OU, grupo e GPO, e como é um pedido de redefinição de senha.', 'Microsoft Learn · AD DS', MS('windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview'), 3, 'Explicar domínio, OU, grupo e GPO em 1 frase cada', 'Escrever o passo a passo de redefinir senha e desbloquear conta no AD + 5 questões', 'suporte'],
    ['1.3', 'Redes na prática: ipconfig, ping, tracert, nslookup, DHCP, Wi-Fi, impressoras', 'Diagnosticar "sem internet" e "impressora não imprime" pelo terminal.', 'Microsoft Learn · Comandos do Windows', MS('windows-server/administration/windows-commands/windows-commands'), 3, 'Rodar ipconfig /all, ping e nslookup e explicar a saída', 'Rodar os 5 comandos, interpretar cada saída e montar um roteiro de diagnóstico de rede', 'suporte'],
    ['1.4', 'Troubleshooting: identificar → isolar → testar → resolver → documentar', 'Seguir um método em vez de tentar coisas ao acaso.', 'Cisco NetAcad · IT Essentials', 'https://www.netacad.com/courses/it-essentials', 2, 'Aplicar as 5 etapas a 1 problema inventado', 'Aplicar as 5 etapas a 2 problemas e escrever o registro de cada um', 'suporte'],
    ['1.5', 'Ferramentas: chamados (GLPI) e acesso remoto (AnyDesk/TeamViewer)', 'Abrir, atualizar e fechar um chamado, e conduzir um acesso remoto com segurança.', 'GLPI · documentação', 'https://glpi-user-documentation.readthedocs.io/fr/latest/', 2, 'Listar os campos de um bom chamado', 'Abrir 3 chamados fictícios no GLPI (demo ou instalado) do início ao fim', 'suporte'],
    ['1.6', 'Atendimento: usuário leigo, registro de chamados, SLA', 'Explicar sem jargão, registrar o que foi feito e respeitar prazos.', 'GLPI', 'https://glpi-project.org/', 2, 'Reescrever 1 explicação técnica para um usuário leigo', 'Simular 2 atendimentos por escrito, com registro e prazo de SLA', 'suporte'],
    ['1.7', 'Office / Google Workspace: administração básica', 'Criar usuário, redefinir senha, compartilhar arquivo e configurar e-mail.', 'Google Workspace · Central de Ajuda do admin', 'https://support.google.com/a', 2, 'Listar 5 pedidos comuns de usuário e onde se resolve cada um', 'Escrever o passo a passo de 3 tarefas de admin (Microsoft 365 ou Workspace)', 'suporte'],
    ['1.P', 'Mini-projeto: 5 casos de troubleshooting documentados no GitHub', 'Ter material de portfólio para mostrar em entrevista de suporte.', 'GitHub', 'https://github.com/', 3, 'Documentar 1 caso (problema, diagnóstico, solução)', 'Documentar os 5 casos num repositório com README organizado', 'suporte', 'projeto']
  ]},
  { nome: 'Desenvolvimento com IA e design', semanas: 4, objetivo: 'Usar o Claude Code com método e deixar os sites com identidade própria, sem "cara de IA".',
    marco: 'Repositórios públicos organizados + perfil no LinkedIn.', t: [
    ['2.1', 'Fluxo de trabalho: plan mode → revisar plano → partes pequenas → testar → commit', 'Trabalhar com a IA em etapas que você consegue conferir.', 'Claude Code · fluxos comuns', CC('common-workflows'), 2, 'Pedir um plano para uma mudança pequena e anotar o que você mudaria nele', 'Fazer 1 mudança real em um site seguindo as 5 etapas, com 1 commit por parte', 'ia'],
    ['2.2', 'CLAUDE.md: regras do projeto', 'Escrever as regras de stack, padrões e o que não fazer para a IA seguir.', 'Claude Code · memória e CLAUDE.md', CC('memory'), 2, 'Listar 5 regras que valem para os seus sites', 'Escrever o CLAUDE.md de um projeto seu e testar se a IA respeita', 'ia'],
    ['2.3', 'Skills: o que são, como usar e criar', 'Criar uma skill própria, por exemplo de design/front-end.', 'Claude Code · skills', CC('skills'), 2, 'Explicar a diferença entre skill e CLAUDE.md', 'Criar uma skill de design com as suas regras de visual', 'ia'],
    ['2.4', 'Plugins, MCP, slash commands, hooks e subagentes', 'Saber para que serve cada um e quando vale usar.', 'Claude Code · MCP, hooks e subagentes', CC('mcp'), 3, 'Uma frase para cada um: plugin, MCP, slash command, hook, subagente', 'Configurar 1 hook ou slash command útil num projeto seu', 'ia'],
    ['2.5', 'Prompts eficazes: contexto, restrições, exemplos, critérios de aceite', 'Pedir de um jeito que dá para conferir se ficou certo.', 'Anthropic · engenharia de prompt', 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', 2, 'Reescrever 1 pedido vago com critérios de aceite', 'Reescrever 3 pedidos antigos seus e comparar os resultados', 'ia'],
    ['2.6', 'Revisão do código gerado: ler o diff, pedir explicação, cortar o desnecessário', 'Entender e corrigir o que a IA escreveu, em vez de aceitar tudo.', 'Claude Code · fluxos comuns', CC('common-workflows'), 3, 'Ler 1 diff e explicar o que mudou', 'Revisar 3 diffs, apontar código desnecessário e pedir a correção', 'ia'],
    ['2.7', 'Escolher a ferramenta por tarefa', 'Saber quando usar IA para código, dados, documentação, revisão ou design, e quando não usar.', 'Claude Code · visão geral', CC('overview'), 1, 'Montar uma tabela tarefa → ferramenta', 'Tabela tarefa → ferramenta + justificar 3 casos em que fazer à mão é melhor', 'ia'],
    ['2.8', 'Riscos: segurança, segredos no código, dependências, dívida técnica', 'Evitar vazar senha, instalar pacote à toa e acumular código que ninguém entende.', 'Claude Code · segurança', CC('security'), 2, 'Listar 5 riscos e como evitar cada um', 'Auditar 1 projeto seu: segredos, dependências e trechos sem uso', 'ia'],
    ['2.9', 'Por que sites de IA parecem iguais', 'Reconhecer gradiente roxo, cards genéricos, emojis, layout padrão e texto vago.', 'Dribbble (referências)', 'https://dribbble.com/', 1, 'Listar 5 sinais de "cara de IA" em um site seu', 'Analisar 3 sites seus e marcar cada sinal encontrado', 'ia'],
    ['2.10', 'Tipografia: pares de fontes, hierarquia, tamanhos', 'Escolher fontes que combinam e montar uma escala de tamanhos.', 'Google Fonts · Knowledge', 'https://fonts.google.com/knowledge', 1, 'Escolher 1 par de fontes e justificar', 'Montar a escala tipográfica (título, subtítulo, corpo, legenda) de um site seu', 'ia'],
    ['2.11', 'Cor: paleta restrita, contraste, acessibilidade', 'Usar poucas cores com contraste suficiente para ler.', 'WebAIM · verificador de contraste', 'https://webaim.org/resources/contrastchecker/', 1, 'Testar o contraste de 3 pares de cor', 'Montar uma paleta de 5 cores com contraste AA conferido', 'ia'],
    ['2.12', 'Espaçamento e grid: ritmo visual, alinhamento', 'Usar uma escala fixa de espaços e alinhar tudo numa grade.', 'MDN · CSS Grid', MDN('Web/CSS/CSS_grid_layout'), 1, 'Definir uma escala de espaços (4, 8, 16...)', 'Refazer o espaçamento de 1 tela usando só a escala', 'ia'],
    ['2.13', 'Referências: moodboard antes de pedir à IA', 'Chegar com referência visual pronta (Dribbble, Behance, sites reais) em vez de deixar a IA inventar.', 'Dribbble', 'https://dribbble.com/', 1, 'Salvar 5 referências de um estilo', 'Montar um moodboard de 10 referências para um site seu', 'ia'],
    ['2.14', 'Design system simples: tokens documentados', 'Documentar cores, fontes e espaços para a IA seguir.', 'Material Design · tokens', 'https://m3.material.io/foundations/design-tokens/overview', 1, 'Listar os tokens de cor de um site seu', 'Escrever o design system (cor, fonte, espaço, raio) em um arquivo do projeto', 'ia'],
    ['2.15', 'Microcopy: textos específicos', 'Trocar frases genéricas por textos que dizem exatamente o que acontece.', 'MDN · aprender desenvolvimento web', MDN('Learn_web_development'), 1, 'Reescrever 3 textos de botão ou aviso', 'Revisar todos os textos de 1 tela de um site seu', 'ia'],
    ['2.P', 'Mini-projeto: remasterizar Life Dashboard, Revisa e Vôlei Help', 'Para cada site: moodboard + design system próprio, refazer o visual com o Claude Code guiado por ele, comparar antes/depois com prints no README.', 'Seus repositórios', 'https://github.com/', 6, 'Avançar 1 etapa de 1 site', 'Concluir 1 site inteiro (moodboard, design system, refação, antes/depois)', 'ia', 'projeto']
  ]},
  { nome: 'Fundamentos de dev', semanas: 4, objetivo: 'Git, Python, SQL e HTTP: a base para o back-end.',
    marco: '', t: [
    ['3.1', 'Git: commits semânticos, branches, merge, conflitos, pull request, README', 'Trabalhar com Git como numa equipe.', 'Pro Git (PT-BR)', 'https://git-scm.com/book/pt-br/v2', 4, 'Fazer 3 commits no padrão Conventional Commits', 'Criar branch, gerar e resolver um conflito, abrir um PR e escrever o README', 'dev'],
    ['3.2', 'Python: estruturas de dados e funções', 'Usar listas, dicionários, conjuntos, tuplas e funções com segurança.', 'Tutorial oficial do Python (PT-BR)', 'https://docs.python.org/pt-br/3/tutorial/', 5, '3 exercícios curtos', '5 exercícios + 1 função com testes simples', 'dev'],
    ['3.3', 'Python: POO', 'Criar classes, herança e composição sem exagero.', 'Tutorial oficial do Python · classes', 'https://docs.python.org/pt-br/3/tutorial/classes.html', 4, 'Criar 1 classe com 2 métodos', 'Modelar 3 classes de um sistema real (ex.: chamados) e usar', 'dev'],
    ['3.4', 'SQL: SELECT, JOIN, GROUP BY, modelagem, chaves', 'Consultar e modelar um banco relacional.', 'SQLBolt', 'https://sqlbolt.com/', 5, '3 consultas', 'Lições do SQLBolt + modelar 3 tabelas com chaves', 'dev'],
    ['3.5', 'HTTP e APIs REST: métodos, status codes, JSON', 'Ler e montar requisições a uma API.', 'MDN · HTTP', MDN('Web/HTTP'), 2, 'Explicar GET, POST, PUT, DELETE e 5 status codes', 'Chamar uma API pública com Python (requests) e tratar os erros', 'dev'],
    ['3.P', 'Mini-projeto: CLI em Python + SQLite com README', 'Um programa de terminal completo, com banco e documentação.', 'Python · sqlite3', 'https://docs.python.org/pt-br/3/library/sqlite3.html', 4, 'Avançar 1 comando da CLI', 'CLI com cadastrar, listar, editar e apagar + README', 'dev', 'projeto']
  ]},
  { nome: 'Back-end Python', semanas: 6, objetivo: 'Flask a fundo: API REST com autenticação, segurança e testes.',
    marco: '', t: [
    ['4.1', 'Flask a fundo: blueprints, templates, SQLAlchemy, migrations', 'Organizar um app Flask grande.', 'Documentação do Flask', 'https://flask.palletsprojects.com/', 8, 'Ler 1 seção + 3 questões', 'Reorganizar um app em blueprints com SQLAlchemy e Flask-Migrate', 'dev'],
    ['4.2', 'API REST em Flask', 'Expor recursos em JSON com rotas, validação e erros padronizados.', 'Documentação do Flask', 'https://flask.palletsprojects.com/', 6, 'Criar 1 rota GET em JSON', 'CRUD completo de um recurso com status codes corretos', 'dev'],
    ['4.3', 'Autenticação: sessão, JWT e hash de senha', 'Entender as duas formas de login e guardar senha com hash.', 'Flask-JWT-Extended', 'https://flask-jwt-extended.readthedocs.io/', 6, 'Explicar sessão x JWT', 'Login com hash de senha e rota protegida por JWT', 'dev'],
    ['4.4', 'Segurança: OWASP Top 10, SQL injection, XSS, CSRF, variáveis de ambiente', 'Saber os ataques comuns e como o próprio código se protege.', 'OWASP Top 10 + PortSwigger', 'https://owasp.org/www-project-top-ten/', 6, '3 questões sobre um risco do OWASP', '2 labs da PortSwigger + revisar um app seu contra o OWASP', 'dev'],
    ['4.5', 'Testes com pytest', 'Escrever testes que pegam erro antes do usuário.', 'Documentação do pytest', 'https://docs.pytest.org/', 6, 'Escrever 2 testes', 'Testar as rotas da API com fixtures', 'dev'],
    ['4.P', 'Mini-projeto: API REST com autenticação e testes', 'Uma API pronta para portfólio.', 'Documentação do Flask', 'https://flask.palletsprojects.com/', 4, 'Avançar 1 parte da API', 'API com auth, testes passando e README', 'dev', 'projeto']
  ]},
  { nome: 'Front-end', semanas: 5, objetivo: 'JavaScript moderno, CSS de layout e React consumindo a sua API.',
    marco: '', t: [
    ['5.1', 'JS moderno: DOM, fetch, async/await, módulos', 'Fazer páginas que buscam e mostram dados.', 'javascript.info', 'https://javascript.info/', 8, '3 exercícios', 'Página que busca dados de uma API e trata erro e carregamento', 'dev'],
    ['5.2', 'CSS: flexbox, grid, responsividade', 'Montar layouts que funcionam do celular ao computador.', 'MDN · aprender desenvolvimento web', MDN('Learn_web_development'), 6, 'Montar 1 layout com flexbox', 'Montar 1 tela responsiva com grid, testada em 3 larguras', 'dev'],
    ['5.3', 'React: componentes, props, state, hooks, consumo de API', 'Construir interfaces em componentes.', 'react.dev · Learn', 'https://react.dev/learn', 12, 'Criar 1 componente com props', 'Lista com estado, filtro e dados vindos de API', 'dev'],
    ['5.P', 'Mini-projeto: front em React consumindo a API da Fase 4', 'Juntar front e back num projeto completo.', 'react.dev', 'https://react.dev/learn', 4, 'Avançar 1 tela', 'Front completo com login usando a API da Fase 4', 'dev', 'projeto']
  ]},
  { nome: 'Deploy e IA em produto', semanas: 3, objetivo: 'Colocar no ar com Docker e integrar uma API de LLM em Python.',
    marco: 'Começar as candidaturas para dev júnior.', t: [
    ['6.1', 'Docker básico: Dockerfile, docker-compose', 'Empacotar um app para rodar igual em qualquer máquina.', 'Docker · Get started', 'https://docs.docker.com/get-started/', 4, 'Explicar imagem x container', 'Dockerfile + docker-compose da sua API', 'dev'],
    ['6.2', 'Deploy: estático de repo privado e Flask', 'Publicar sites estáticos (Cloudflare Pages, Netlify, Vercel) e Flask (Render, PythonAnywhere).', 'Cloudflare Pages · docs', 'https://developers.cloudflare.com/pages/', 4, 'Comparar 2 hospedagens', 'Publicar 1 site estático de repo privado e 1 app Flask', 'dev'],
    ['6.3', 'API de LLM em Python: chamadas, prompt de sistema, custos, erros', 'Usar um modelo de IA dentro de um produto, com controle de custo e erro.', 'Anthropic · API', 'https://docs.anthropic.com/en/api/overview', 6, 'Fazer 1 chamada e ler a resposta', 'Script com prompt de sistema, tratamento de erro e cálculo de custo', 'ia'],
    ['6.P', 'Mini-projeto: IA no Revisa (ex.: gerar questões de revisão)', 'Uma funcionalidade real com IA num app seu.', 'Anthropic · API', 'https://docs.anthropic.com/en/api/overview', 4, 'Avançar 1 parte', 'Funcionalidade no ar, com limite de custo e README', 'ia', 'projeto']
  ]},
  { nome: 'Manutenção contínua', continuo: true, objetivo: 'Em paralelo e com baixa frequência, sem bloquear as fases.',
    marco: '', t: [
    ['M.1', 'Java básico: sintaxe e POO', 'Conseguir explicar o código do TCC em Spring Boot.', 'dev.java · Learn', 'https://dev.java/learn/', 6, 'Ler 1 trecho do TCC e explicar', 'Reescrever 1 classe do TCC com comentários seus', 'manutencao'],
    ['M.2', 'Leitura técnica em inglês', 'Ler documentação em inglês sem travar.', 'Documentação da fase atual', 'https://flask.palletsprojects.com/', 6, 'Ler 1 página de documentação e resumir em 3 frases', 'Ler 1 guia inteiro e anotar 10 termos novos', 'manutencao']
  ]}
];

const ciclos = [], topicos = [];
C.forEach((c, i) => {
  const id = 'f' + i;
  ciclos.push({ id, numero: c.continuo ? 'M' : String(i), nome: c.nome, ordem: i + 1, objetivo: c.objetivo, marco: c.marco, semanas: c.semanas || 0,
    prioridade: !!c.prioridade, continuo: !!c.continuo, status: 'pendente' });
  c.t.forEach((r, j) => {
    const [num, titulo, objetivo, curso, link, est, curta, longa, trilha, tipo = 'principal'] = r;
    topicos.push({ id: 't' + num.replace('.', '-'), num, ciclo_id: id, ordem: j + 1, titulo, objetivo, curso, link, estimativa_dias: est,
      pratica_curta: curta, pratica_longa: longa, trilha, tipo, inicia_apos: null, termina_antes_de: null, status: 'pendente' });
  });
});
return { versao: 2, ciclos, topicos };
})();
