/* Roteiro de Informática · roteiro inicial (seed).
   Carregado só na primeira vez. Depois disso o roteiro vive no navegador e é editado pelo app. */
window.SEED = (() => {
const X = n => `https://cs50.harvard.edu/x/weeks/${n}/`;
const CY = n => `https://cs50.harvard.edu/cybersecurity/weeks/${n}/`;
const SQ = n => `https://cs50.harvard.edu/sql/weeks/${n}/`;
const WB = n => `https://cs50.harvard.edu/web/weeks/${n}/`;
const N2T = 'https://www.nand2tetris.org/course';
const LJ = 'https://labex.io/linuxjourney';
const NET = 'https://www.netacad.com/';
const PS = p => 'https://portswigger.net/web-security/' + p;

// [num, titulo, curso, link, est, pratica, trilha, tipo, inicia_apos, termina_antes_de]
const C = [
  { id: 'c1', nome: 'Fundamentos de computação', objetivo: 'Base de ciência da computação com o CS50x: C, algoritmos, memória, Python, SQL e web.',
    projeto: 'Projeto final do CS50x', projeto_link: 'https://cs50.harvard.edu/x/project/', t: [
    ['1.1', 'Pensamento computacional, binário, representação', 'CS50x · Semana 0 (Scratch)', X(0), 2, 'Converter 5 números binário↔decimal', 'base'],
    ['1.2', 'C: variáveis, condições, loops', 'CS50x · Semana 1', X(1), 4, 'Problem set 1'],
    ['1.3', 'Arrays, strings, compilação', 'CS50x · Semana 2', X(2), 4, 'Problem set 2'],
    ['1.4', 'Algoritmos: busca, ordenação, Big O', 'CS50x · Semana 3', X(3), 4, 'Implementar 2 ordenações'],
    ['1.5', 'Memória, ponteiros', 'CS50x · Semana 4', X(4), 5, 'Problem set 4'],
    ['1.6', 'Estruturas de dados: listas, hash, árvores', 'CS50x · Semana 5', X(5), 5, 'Problem set 5'],
    ['1.7', 'Python', 'CS50x · Semana 6', X(6), 3, '5 mini exercícios'],
    ['1.8', 'SQL', 'CS50x · Semana 7', X(7), 3, 'Problem set 7'],
    ['1.9', 'HTML, CSS, JS', 'CS50x · Semana 8', X(8), 3, 'Página simples'],
    ['1.10', 'Flask', 'CS50x · Semana 9', X(9), 4, 'Problem set 9'],
    ['1.11', 'Lógica de programação', 'IFRS · Lógica de Programação', 'https://moodle.ifrs.edu.br/', 3, 'Exercícios do curso', 'programacao', 'paralelo', '1.2', '1.6']
  ]},
  { id: 'c2', nome: 'Hardware e sistemas', objetivo: 'Do transistor ao computador com o Nand2Tetris, mais Linux, sistema operacional e um pouco de robótica.',
    projeto: 'Script Python que lê informações do sistema (CPU, memória, processos)', projeto_link: '', t: [
    ['2.1', 'Portas lógicas e álgebra booleana', 'Nand2Tetris · Projeto 1', N2T, 4, 'Construir as portas', 'base'],
    ['2.2', 'Aritmética: somadores, ALU', 'Nand2Tetris · Projeto 2', N2T, 4, 'ALU', 'base'],
    ['2.3', 'Memória: flip-flops, RAM', 'Nand2Tetris · Projeto 3', N2T, 4, 'RAM', 'base'],
    ['2.4', 'Linguagem de máquina', 'Nand2Tetris · Projeto 4', N2T, 3, '2 programas em assembly', 'base'],
    ['2.5', 'Arquitetura: CPU, computador', 'Nand2Tetris · Projeto 5', N2T, 5, 'CPU', 'base'],
    ['2.6', 'Assembler', 'Nand2Tetris · Projeto 6', N2T, 4, 'Assembler em Python'],
    ['2.7', 'Linux: terminal, arquivos, permissões', 'Linux Journey', LJ, 4, '5 tarefas no terminal', 'base', 'paralelo', '2.1', '2.4'],
    ['2.8', 'SO: processos, memória, escalonamento', 'Linux Journey + leituras', LJ, 3, '5 questões conceituais', 'base', 'paralelo', '2.7', '2.6'],
    ['2.9', 'Robótica básica: Arduino, sensores', 'Tinkercad Circuits', 'https://www.tinkercad.com/circuits', 3, 'Circuito com LED + sensor', 'base', 'paralelo', '2.5', 'projeto']
  ]},
  { id: 'c3', nome: 'Redes e segurança', objetivo: 'Como as redes funcionam e como proteger contas, dados, sistemas e aplicações web.',
    projeto: 'Auditar e corrigir a segurança de um app Flask (o TCC, se for feito)', projeto_link: '', t: [
    ['3.1', 'Modelos OSI/TCP-IP, IP, sub-redes', 'NetAcad · Intro to Networks', NET, 5, '5 exercícios de sub-rede', 'base'],
    ['3.2', 'DNS, HTTP/HTTPS, portas', 'NetAcad + leituras', NET, 3, '5 questões', 'base'],
    ['3.3', 'Segurança de contas (senhas, 2FA, hash)', 'CS50 Cybersecurity · Aula 0', CY(0), 2, '5 questões', 'base'],
    ['3.4', 'Segurança de dados (criptografia)', 'CS50 Cybersecurity · Aula 1', CY(1), 3, '5 questões', 'base'],
    ['3.5', 'Segurança de sistemas', 'CS50 Cybersecurity · Aula 2', CY(2), 2, '5 questões', 'base'],
    ['3.6', 'Segurança de software', 'CS50 Cybersecurity · Aula 3', CY(3), 3, '5 questões', 'base'],
    ['3.7', 'Privacidade', 'CS50 Cybersecurity · Aula 4', CY(4), 2, '5 questões', 'base'],
    ['3.8', 'OWASP Top 10', 'OWASP Top 10', 'https://owasp.org/www-project-top-ten/', 3, 'Mapear riscos no próprio app', 'base', 'paralelo', '3.3', '3.9'],
    ['3.9', 'SQL injection', 'PortSwigger Web Security Academy', PS('sql-injection'), 3, 'Labs', 'base'],
    ['3.10', 'XSS e CSRF', 'PortSwigger Web Security Academy', PS('cross-site-scripting'), 4, 'Labs', 'base'],
    ['3.11', 'Autenticação e controle de acesso', 'PortSwigger Web Security Academy', PS('authentication'), 4, 'Labs', 'base']
  ]},
  { id: 'c4', nome: 'Banco de dados', objetivo: 'SQL de verdade com o CS50 SQL: consultar, relacionar, modelar, otimizar e escalar.',
    projeto: 'Projeto final do CS50 SQL', projeto_link: 'https://cs50.harvard.edu/sql/project/', t: [
    ['4.1', 'Querying', 'CS50 SQL · Semana 0', SQ(0), 3, 'Problem set'],
    ['4.2', 'Relating (joins)', 'CS50 SQL · Semana 1', SQ(1), 3, 'Problem set'],
    ['4.3', 'Designing (modelagem, normalização)', 'CS50 SQL · Semana 2', SQ(2), 4, 'Problem set'],
    ['4.4', 'Writing (insert, update, delete)', 'CS50 SQL · Semana 3', SQ(3), 3, 'Problem set'],
    ['4.5', 'Viewing (views)', 'CS50 SQL · Semana 4', SQ(4), 2, 'Problem set'],
    ['4.6', 'Optimizing (índices, transações)', 'CS50 SQL · Semana 5', SQ(5), 3, 'Problem set'],
    ['4.7', 'Scaling', 'CS50 SQL · Semana 6', SQ(6), 3, 'Problem set']
  ]},
  { id: 'c5', nome: 'Web full stack', objetivo: 'Aplicações web completas com o CS50 Web: Git, Django, JavaScript, testes e segurança.',
    projeto: 'Projeto final do CS50 Web', projeto_link: 'https://cs50.harvard.edu/web/projects/final/capstone/', t: [
    ['5.1', 'HTML/CSS', 'CS50 Web · Aula 0', WB(0), 2, 'Projeto 0'],
    ['5.2', 'Git', 'CS50 Web · Aula 1', WB(1), 2, 'Repositório com commits'],
    ['5.3', 'Python', 'CS50 Web · Aula 2', WB(2), 2, '5 exercícios'],
    ['5.4', 'Django', 'CS50 Web · Aula 3', WB(3), 4, 'Projeto 1'],
    ['5.5', 'SQL, models, migrations', 'CS50 Web · Aula 4', WB(4), 4, 'Projeto 2'],
    ['5.6', 'JavaScript', 'CS50 Web · Aula 5', WB(5), 4, 'Projeto 3'],
    ['5.7', 'Interfaces de usuário', 'CS50 Web · Aula 6', WB(6), 3, 'Exercícios'],
    ['5.8', 'Testes, CI/CD', 'CS50 Web · Aula 7', WB(7), 3, 'Testes no próprio projeto'],
    ['5.9', 'Escalabilidade e segurança', 'CS50 Web · Aula 8', WB(8), 3, '5 questões']
  ]},
  { id: 'c6', nome: 'Aprofundamento (opcional)', objetivo: 'Opção A: CS50 AI (https://cs50.harvard.edu/ai/). Opção B: POO e estruturas de dados em Java. Os tópicos entram depois, pela aba Roteiro.',
    projeto: '', projeto_link: '', t: [] }
];

const ciclos = [], topicos = [];
C.forEach((c, i) => {
  ciclos.push({ id: c.id, nome: c.nome, ordem: i + 1, objetivo: c.objetivo, projeto_integrador: c.projeto, projeto_link: c.projeto_link, status: 'pendente' });
  c.t.forEach((r, j) => {
    const [num, titulo, curso, link, est, pratica, trilha = 'programacao', tipo = 'principal', ini = null, fim = null] = r;
    topicos.push({
      id: 't' + num.replace('.', '-'), num, ciclo_id: c.id, ordem: j + 1, titulo, curso, link, estimativa_dias: est,
      pratica_curta: 'Parte da aula + 3 questões',
      pratica_longa: 'Aula completa + ' + (/^[A-Z][a-z]/.test(pratica) ? pratica.charAt(0).toLowerCase() + pratica.slice(1) : pratica),
      trilha, tipo,
      inicia_apos: ini ? (ini === 'projeto' ? 'projeto' : 't' + ini.replace('.', '-')) : null,
      termina_antes_de: fim ? (fim === 'projeto' ? 'projeto' : 't' + fim.replace('.', '-')) : null,
      status: 'pendente'
    });
  });
});
return { versao: 1, ciclos, topicos };
})();
