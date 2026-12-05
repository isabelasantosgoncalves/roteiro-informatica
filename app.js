'use strict';
/* Roteiro de Informática. Interface e lógica.
   O roteiro inicial vem de seed.js. Roteiro editado, sessões ficam no localStorage. */
(() => {
const KEY = 'roteiro-info-v1', KTEMA = 'roteiro-info-tema';
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const DSEM = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

/* ---------- armazenamento ---------- */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* nada */ } }
};
const clone = o => JSON.parse(JSON.stringify(o));
function novoEstado() {
  const s = clone(window.SEED);
  s.sessoes = []; s.revisoes = []; s.prefs = { tempo: 'curto' };
  return s;
}
function carregar() {
  try {
    const o = JSON.parse(store.get(KEY));
    // Roteiro novo (versão maior no seed): troca o conteúdo. Sessões ficam guardadas.
    if (o && Array.isArray(o.ciclos) && (o.versao || 1) < window.SEED.versao) {
      const n = novoEstado(); n.historico_antigo = { ciclos: o.ciclos, topicos: o.topicos, sessoes: o.sessoes || [] }; n.prefs = o.prefs || n.prefs; return n;
    }
    if (o && Array.isArray(o.ciclos) && Array.isArray(o.topicos)) {
      o.sessoes = o.sessoes || []; o.revisoes = o.revisoes || []; o.prefs = o.prefs || { tempo: 'curto' };
      return o;
    }
  } catch (e) { /* estado inválido: recomeça */ }
  return novoEstado();
}
let S = carregar();
const salvar = () => store.set(KEY, JSON.stringify(S));
salvar();

/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const hoje = () => iso(new Date());
const deIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const somaDias = (s, n) => { const d = deIso(s); d.setDate(d.getDate() + n); return iso(d); };
const dm = s => { const d = deIso(s); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1); };
const dExt = s => { const d = deIso(s); return DSEM[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()]; };
const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
let tt;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600); }

/* ---------- consultas ---------- */
const ciclos = () => S.ciclos.slice().sort((a, b) => a.ordem - b.ordem);
const cic = id => S.ciclos.find(c => c.id === id);
const top = id => S.topicos.find(t => t.id === id);
const tops = cid => S.topicos.filter(t => t.ciclo_id === cid).sort((a, b) => a.ordem - b.ordem);
const feito = t => t && t.status === 'concluido';
const sessoesDe = tid => S.sessoes.filter(s => s.topico_id === tid);
const diasReais = tid => new Set(sessoesDe(tid).filter(s => !s.revisao).map(s => s.data)).size;
const ultima = tid => { const l = sessoesDe(tid).filter(s => s.total); return l.length ? l[l.length - 1] : null; };
const nomeTop = t => `[${t.num}] ${t.titulo}`;
const cicloAtual = () => ciclos().find(c => !c.continuo && c.status !== 'concluido' && tops(c.id).length > 0) || null;
const fases = () => ciclos().filter(c => !c.continuo);
const rotulo = c => c.continuo ? 'Manutenção' : 'Fase ' + c.numero;
const proxMarco = () => { const a = cicloAtual(); if (!a) return null; return fases().find(c => c.ordem >= a.ordem && c.marco && c.status !== 'concluido') || null; };
const proxPrincipal = c => tops(c.id).find(t => t.tipo !== 'paralelo' && !feito(t)) || null;

function paraleloComecou(p) {
  if (p.status === 'em_andamento') return true;
  if (!p.inicia_apos) return true;
  if (p.inicia_apos === 'projeto') return false;
  const a = top(p.inicia_apos);
  return !a || feito(a);
}
function limiteAtingido(p, c) {
  if (!p.termina_antes_de) return false;
  const pp = proxPrincipal(c);
  if (p.termina_antes_de === 'projeto') return !pp;
  const L = top(p.termina_antes_de);
  if (!L) return false;
  if (feito(L) || L.status === 'em_andamento') return true;
  return !!(pp && pp.ordem >= L.ordem);
}
const limiteNome = p => p.termina_antes_de === 'projeto' ? 'o projeto integrador' : (top(p.termina_antes_de) ? nomeTop(top(p.termina_antes_de)) : '—');
const inicioNome = p => p.inicia_apos ? (top(p.inicia_apos) ? nomeTop(top(p.inicia_apos)) : '—') : 'início da fase';

/* O que estudar hoje, conforme o tempo do dia (seção 5.1 do roteiro). */
function plano(tempo) {
  const c = cicloAtual();
  if (!c) return { c: null, foco: [], projeto: false };
  const pp = proxPrincipal(c);
  const pars = tops(c.id).filter(t => t.tipo === 'paralelo' && !feito(t));
  const ativos = pars.filter(paraleloComecou);
  const atrasados = ativos.filter(p => limiteAtingido(p, c));
  let foco = [];
  if (tempo === 'curto') {
    if (ativos.length) foco = [atrasados[0] || ativos[0]];
    else if (pp) foco = [pp];
    else if (pars.length) foco = [pars[0]];
  } else {
    if (pp) foco = [pp, ...atrasados];
    else foco = pars.slice();
  }
  const resto = tops(c.id).filter(t => !feito(t));
  return { c, pp, ativos, atrasados, foco, projeto: resto.length === 0 };
}

/* ---------- ui ---------- */
const UI = { view: 'hoje', form: null, editT: null, editC: null, confirma: null, extra: null };
const TEMAS = [['noite', 'azul-noite', '#0A1024'], ['grafite', 'grafite quente', '#14110F'], ['roxo', 'roxo', '#130E22'], ['floresta', 'verde-floresta', '#08140F'], ['claro', 'claro', '#F6F2EA']];
const TRILHAS = { base: ['base', 'vi'], suporte: ['suporte', 'am'], ia: ['IA e design', 'acc'], dev: ['dev', 'cy'], manutencao: ['manutenção', ''], programacao: ['dev', 'cy'] };
const NAV = [['hoje', 'hoje'], ['progresso', 'progresso'], ['roteiro', 'roteiro'], ['exportar', 'exportar']];

function render() {
  $('#nav').innerHTML = NAV.map(([k, l]) => `<button class="${UI.view === k ? 'on' : ''}" data-act="go" data-v="${k}">${l}</button>`).join('');
  const atual = cicloAtual();
  $('#sideCiclos').innerHTML = ciclos().map(c => {
    const ts = tops(c.id), f = ts.filter(feito).length, pc = ts.length ? Math.round(f / ts.length * 100) : 0;
    const cls = (c.status === 'concluido' ? 'done ' : '') + (atual && atual.id === c.id ? 'cur' : '');
    return `<button class="sc ${cls}" data-act="verCiclo" data-id="${c.id}"><div class="row"><span class="nm">${c.continuo ? '∞' : c.numero}. ${esc(c.nome)}</span><span class="pc">${c.status === 'concluido' ? '✓' : ts.length ? pc + '%' : '—'}</span></div><div class="bar"><i style="width:${pc}%"></i></div></button>`;
  }).join('');
  const tot = S.topicos.filter(t => !cic(t.ciclo_id)?.continuo).length, fe = S.topicos.filter(t => feito(t) && !cic(t.ciclo_id)?.continuo).length;
  $('#topPct').textContent = (tot ? Math.round(fe / tot * 100) : 0) + '%';
  const tema = document.documentElement.dataset.theme || 'noite';
  $('#temas').innerHTML = '<span>fundo</span>' + TEMAS.map(([k, nome, cor]) => `<button class="sw ${k === tema ? 'on' : ''}" style="background:${cor}" data-act="theme" data-t="${k}" title="${nome}" aria-label="Fundo ${nome}"></button>`).join('');
  const v = { hoje: vHoje, progresso: vProgresso, roteiro: vRoteiro, exportar: vExportar }[UI.view] || vHoje;
  $('#main').innerHTML = v();
}

const cab = (crumb, titulo, lead) => `<div class="head"><div class="crumb">~/roteiro/<b>${crumb}</b></div><h1>${titulo}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const term = (ttl, body, rt = '') => `<section class="card term"><div class="term-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="ttl">${ttl}</span>${rt ? `<span class="rt">${rt}</span>` : ''}</div><div class="term-body">${body}</div></section>`;

function estBar(t) {
  const r = diasReais(t.id), e = t.estimativa_dias || 1, pc = Math.min(100, r / e * 100);
  return `<div class="est ${r > e ? 'over' : ''}"><span>dia ${r}/${e} est.</span><div class="bar"><i style="width:${pc}%"></i></div></div>`;
}
function tagsTop(t) {
  const tr = TRILHAS[t.trilha] || TRILHAS.dev;
  const tg = [`<span class="tag ${tr[1]}">${tr[0]}</span>`];
  if (t.tipo === 'projeto') tg.push('<span class="tag acc">mini-projeto · assunto avaliado</span>');
  if (t.tipo === 'paralelo') tg.push('<span class="tag am">paralelo</span>');
  if (t.status === 'em_andamento') tg.push('<span class="tag cy">em andamento</span>');
  if (feito(t)) tg.push('<span class="tag acc">concluído</span>');
  return `<div class="tags">${tg.join('')}</div>`;
}

/* ---------- HOJE ---------- */
function vHoje() {
  const tempo = S.prefs.tempo || 'curto';
  const P = plano(tempo);
  let h = cab('hoje', dExt(hoje()).replace(/^./, m => m.toUpperCase()), P.c ? `${rotulo(P.c)} · ${esc(P.c.nome)}${P.c.prioridade ? ' · prioridade' : ''}` : '');
  if (!P.c) {
    return h + term('fim.sh', `<div class="empty"><div class="big">✓</div>Todas as fases estão concluídas.<br>Crie uma nova fase na aba roteiro.</div>`);
  }
  h += `<div class="hoje-top"><div class="seg-ctl" role="group" aria-label="Tempo do dia">
    <button class="${tempo === 'curto' ? 'on' : ''}" data-act="tempo" data-t="curto">pouco tempo<small>≈30 min · 3 questões</small></button>
    <button class="${tempo === 'longo' ? 'on' : ''}" data-act="tempo" data-t="longo">mais tempo<small>1h+ · 5 questões</small></button>
  </div></div>`;
  const pm = proxMarco();
  if (pm) h += `<div class="alert cy"><b>Próximo marco</b> (ao fechar a ${rotulo(pm)}): ${esc(pm.marco)}</div>`;

  if (UI.extra) {
    const prox = P.foco[0];
    h += `<div class="alert acc"><b>${esc(UI.extra)}</b> concluído.${prox ? ` Ainda tem tempo? O próximo é <b>${esc(nomeTop(prox))}</b>, logo abaixo.` : ''}</div>`;
  }

  if (P.projeto) {
    const c = P.c;
    h += term('projeto_integrador.sh', `<div class="topic-id">${rotulo(c).toUpperCase()} · PROJETO</div>
      <div class="topic-title">${esc(c.projeto_integrador || 'Projeto do ciclo')}</div>
      <p class="note">Todos os assuntos da fase estão concluídos. A fase fecha quando você marcar o projeto como feito.</p>
      ${c.projeto_link ? `<p><a href="${esc(c.projeto_link)}" target="_blank" rel="noopener">${esc(c.projeto_link)} ↗</a></p>` : ''}
      <div class="btns"><button class="btn pri" data-act="projetoFeito" data-id="${c.id}">✓ marcar projeto como feito</button></div>`, '<span class="tag acc">liberado</span>');
    return h;
  }

  P.foco.forEach((t, i) => {
    const atras = P.atrasados.includes(t);
    let aviso = '';
    if (t.tipo === 'paralelo' && atras) aviso = `<div class="alert">Este paralelo chegou ao limite (${esc(limiteNome(t))}) e ainda não foi concluído, por isso aparece também nos dias de mais tempo.</div>`;
    else if (t.tipo === 'paralelo') aviso = `<p class="note">Paralelo: começou depois de ${esc(inicioNome(t))} e precisa terminar antes de ${esc(limiteNome(t))}.</p>`;
    const pratica = tempo === 'curto' ? t.pratica_curta : t.pratica_longa;
    const u = ultima(t.id);
    h += term(i === 0 ? 'hoje.sh' : 'tambem_hoje.sh', `
      <div class="topic-id">${t.num} · ${rotulo(cic(t.ciclo_id)).toUpperCase()}</div>
      <div class="topic-title">${esc(t.titulo)}</div>
      ${tagsTop(t)}
      <dl class="kv">
        ${t.objetivo ? `<dt>objetivo</dt><dd>${esc(t.objetivo)}</dd>` : ''}
        <dt>curso</dt><dd>${esc(t.curso)}</dd>
        <dt>link</dt><dd>${t.link ? `<a href="${esc(t.link)}" target="_blank" rel="noopener">${esc(t.link.replace(/^https?:\/\//, ''))} ↗</a>` : '—'}</dd>
        <dt>estimativa</dt><dd>${estBar(t)}</dd>
        ${u ? `<dt>última nota</dt><dd class="mono">${u.acertos}/${u.total} em ${dm(u.data)}</dd>` : ''}
      </dl>
      ${aviso}
      <div class="task"><b>prática ${tempo === 'curto' ? 'curta' : 'longa'}:</b> ${esc(pratica)}${tempo === 'curto' ? ' <span class="note">(vale 3 questões)</span>' : ' <span class="note">(vale 5 questões)</span>'}</div>
      <div class="btns" style="margin-top:16px"><button class="btn pri" data-act="abrirForm" data-id="${t.id}">registrar sessão</button></div>
      ${UI.form === t.id ? formSessao(t, tempo) : ''}`, i === 0 ? '' : '<span class="tag am">também hoje</span>');
  });

  const man = ciclos().filter(c => c.continuo).flatMap(c => tops(c.id)).filter(t => !feito(t));
  if (man.length) {
    h += term('manutencao.log', `<p class="note" style="margin-top:0">Em paralelo, com baixa frequência (1 ou 2 vezes por semana). Não bloqueia a fase.</p>` + man.map(t => {
      const u = ultima(t.id);
      return `<div class="mini"><div class="grow"><div class="t">${esc(nomeTop(t))}</div><div class="s">${esc(t.pratica_curta)}${u ? ' · última: ' + dm(u.data) : ''}</div></div><button class="btn sm" data-act="abrirForm" data-id="${t.id}">registrar</button></div>${UI.form === t.id ? formSessao(t, tempo) : ''}`;
    }).join(''), '<span class="tag">contínuo</span>');
  }

  if (tempo === 'curto' && P.pp && !P.foco.includes(P.pp)) {
    h += `<p class="note">Nos dias de mais tempo o foco é o tópico principal: <b>${esc(nomeTop(P.pp))}</b>.</p>`;
  } else if (tempo === 'longo' && P.ativos.length && !P.atrasados.length) {
    h += `<p class="note">Nos dias de pouco tempo entra o paralelo: <b>${esc(nomeTop(P.ativos[0]))}</b>.</p>`;
  }
  return h;
}

function formSessao(t, tempo) {
  const f = UI.f || {};
  const total = (f.tempo || tempo) === 'curto' ? 3 : 5;
  const ab = S.topicos.filter(x => !feito(x) || x.id === t.id);
  const opts = ciclos().map(c => { const l = ab.filter(x => x.ciclo_id === c.id); return l.length ? `<optgroup label="${rotulo(c)} · ${esc(c.nome)}">${l.map(x => `<option value="${x.id}" ${x.id === (f.topico || t.id) ? 'selected' : ''}>${esc(nomeTop(x))}</option>`).join('')}</optgroup>` : ''; }).join('');
  const ac = f.acertos == null ? null : Math.min(f.acertos, total);
  return `<div class="editor" style="margin-top:16px"><div class="form">
    <div class="field"><label for="fTop">tópico estudado</label><select id="fTop" data-ch="fTop">${opts}</select></div>
    <div class="row2">
      <div class="field"><label for="fData">data</label><input type="date" id="fData" value="${f.data || hoje()}" max="${hoje()}"></div>
      <div><span class="lbl">tempo</span><div class="chips"><button class="chip ${(f.tempo || tempo) === 'curto' ? 'on' : ''}" data-act="fTempo" data-t="curto">≈30 min</button><button class="chip ${(f.tempo || tempo) === 'longo' ? 'on' : ''}" data-act="fTempo" data-t="longo">1h+</button></div></div>
    </div>
    <div><span class="lbl">status</span><div class="chips"><button class="chip st-and ${f.status !== 'concluido' ? 'on' : ''}" data-act="fStatus" data-s="em_andamento">em andamento</button><button class="chip ${f.status === 'concluido' ? 'on' : ''}" data-act="fStatus" data-s="concluido">concluído</button></div></div>
    <div><span class="lbl">nota prática (acertos de ${total})</span><div class="chips">${Array.from({ length: total + 1 }, (_, i) => `<button class="chip ${ac === i ? 'on' : ''}" data-act="fNota" data-n="${i}">${i}/${total}</button>`).join('')}</div></div>
    <div class="btns"><button class="btn pri" data-act="salvarSessao">salvar</button><button class="btn ghost" data-act="fecharForm">cancelar</button></div>
  </div></div>`;
}

/* ---------- PROGRESSO ---------- */
function vProgresso() {
  const ses = S.sessoes, dias = new Set(ses.map(s => s.data)).size;
  const fe = S.topicos.filter(feito).length;
  const cc = fases().filter(c => c.status === 'concluido').length;
  let h = cab('progresso', 'Progresso', 'As estimativas são referência. O app compara com os dias reais, sem penalizar atraso.');
  h += `<div class="stats">
    <div class="stat"><div class="n">${fe}<small>/${S.topicos.length}</small></div><div class="l">tópicos concluídos</div></div>
    <div class="stat"><div class="n">${dias}</div><div class="l">dias estudados</div></div>
    <div class="stat"><div class="n">${ses.length}</div><div class="l">sessões</div></div>
    <div class="stat"><div class="n">${cc}<small>/${fases().length}</small></div><div class="l">fases fechadas</div></div></div>`;
  ciclos().forEach(c => {
    const ts = tops(c.id), f = ts.filter(feito).length, pc = ts.length ? Math.round(f / ts.length * 100) : 0;
    const ids = new Set(ts.map(t => t.id));
    const dc = new Set(ses.filter(s => ids.has(s.topico_id)).map(s => s.data)).size;
    const est = ts.reduce((a, t) => a + (+t.estimativa_dias || 0), 0);
    const st = c.status === 'concluido' ? 'concluido' : (ses.some(s => ids.has(s.topico_id)) ? 'em_andamento' : 'pendente');
    let body = `<div class="ciclo-head"><div><div class="topic-id">${rotulo(c).toUpperCase()}${c.semanas ? ' · ≈' + plural(c.semanas, 'semana', 'semanas') : ''}${c.prioridade ? ' · PRIORIDADE' : ''}</div><h2 style="margin:2px 0 0">${esc(c.nome)}</h2></div>
      <div class="tags"><span class="tag">${pc}% · ${f}/${ts.length} tópicos</span><span class="tag cy">${plural(dc, 'dia estudado', 'dias estudados')}</span><span class="tag">${est} dias estimados</span><span class="tag ${st === 'concluido' ? 'acc' : ''}">${st.replace('_', ' ')}</span></div>
      <div class="bar seg"><i style="width:${pc}%"></i></div></div>`;
    if (ts.length) {
      body += `<div class="scroll-x"><table class="tb"><thead><tr><th>#</th><th>tópico</th><th>est.</th><th>real</th><th>nota</th><th>status</th></tr></thead><tbody>${ts.map(t => {
        const r = diasReais(t.id), u = ultima(t.id), e = +t.estimativa_dias || 0;
        return `<tr><td class="num">${t.num}</td><td>${esc(t.titulo)}${t.tipo === 'paralelo' ? ' <span class="tag am">paralelo</span>' : ''}</td><td class="n">${e}</td><td class="n ${r > e ? 'over' : r && feito(t) ? 'under' : ''}">${r}${r > e ? ' (+' + (r - e) + ')' : ''}</td><td class="n">${u ? u.acertos + '/' + u.total : '—'}</td><td class="st st-${t.status}">${t.status.replace('_', ' ')}</td></tr>`;
      }).join('')}</tbody></table></div>`;
    } else body += `<div class="empty">sem tópicos ainda · adicione pela aba roteiro</div>`;
    if (c.marco) body += `<p class="note" style="margin:14px 0 0"><b>Marco:</b> ${esc(c.marco)}${c.status === 'concluido' ? ' · <span class="under">liberado</span>' : ''}</p>`;
    if (!c.continuo && !ts.some(t => t.tipo === 'projeto')) body += `<p class="note" style="margin:14px 0 0"><b>Projeto:</b> ${esc(c.projeto_integrador || 'a definir')}${c.status === 'concluido' ? ' · <span class="under">feito</span>' : f === ts.length && ts.length ? ` · <button class="btn sm pri" data-act="projetoFeito" data-id="${c.id}">marcar como feito</button>` : ' · libera quando todos os assuntos forem concluídos'}</p>`;
    h += `<div id="ciclo-${c.id}">${term(`fase_${c.numero}.md`, body)}</div>`;
  });
  return h;
}

/* ---------- ROTEIRO (edição) ---------- */
function vRoteiro() {
  let h = cab('roteiro', 'Roteiro', 'Adicione, remova ou reordene fases e assuntos, e ajuste as durações. A ordem das fases define o que aparece em Hoje.');
  const cs = ciclos();
  cs.forEach((c, ci) => {
    const ts = tops(c.id);
    let body = `<div class="ed-row" style="border:0"><div class="grow"><div class="topic-id">${rotulo(c).toUpperCase()}${c.status === 'concluido' ? ' · CONCLUÍDA' : ''}</div><h2 style="margin:2px 0 4px">${esc(c.nome)}</h2><div class="note">${esc(c.objetivo || '')}</div></div>
      <div class="ed-actions"><button class="ib" data-act="cUp" data-id="${c.id}" ${ci === 0 ? 'disabled' : ''} aria-label="Subir ciclo">↑</button><button class="ib" data-act="cDown" data-id="${c.id}" ${ci === cs.length - 1 ? 'disabled' : ''} aria-label="Descer ciclo">↓</button><button class="ib" data-act="cEdit" data-id="${c.id}" aria-label="Editar ciclo">✎</button><button class="ib rd" data-act="cDel" data-id="${c.id}" aria-label="Remover ciclo">✕</button></div></div>`;
    if (UI.confirma === 'c' + c.id) body += `<div class="alert rd">Remover a fase e seus ${ts.length} assuntos (com sessões)? <button class="btn sm" data-act="cDelYes" data-id="${c.id}">remover</button> <button class="btn sm ghost" data-act="noConf">cancelar</button></div>`;
    if (UI.editC === c.id) body += editorCiclo(c);
    body += ts.map((t, ti) => {
      let r = `<div class="ed-row"><span class="num mono" style="width:38px;color:var(--tx3)">${t.num}</span><div class="grow"><div class="t">${esc(t.titulo)}</div><div class="s">${esc(t.curso)} · ${t.estimativa_dias}d${t.tipo === 'paralelo' ? ` · paralelo: após ${esc(t.inicia_apos === 'projeto' ? 'projeto' : top(t.inicia_apos) ? top(t.inicia_apos).num : '—')}, antes de ${esc(t.termina_antes_de === 'projeto' ? 'projeto' : top(t.termina_antes_de) ? top(t.termina_antes_de).num : '—')}` : ''} · <span class="st-${t.status}">${t.status.replace('_', ' ')}</span></div></div>
        <div class="ed-actions"><button class="ib" data-act="tUp" data-id="${t.id}" ${ti === 0 ? 'disabled' : ''} aria-label="Subir">↑</button><button class="ib" data-act="tDown" data-id="${t.id}" ${ti === ts.length - 1 ? 'disabled' : ''} aria-label="Descer">↓</button><button class="ib" data-act="tEdit" data-id="${t.id}" aria-label="Editar">✎</button><button class="ib rd" data-act="tDel" data-id="${t.id}" aria-label="Remover">✕</button></div></div>`;
      if (UI.confirma === 't' + t.id) r += `<div class="alert rd">Remover ${esc(nomeTop(t))} e o histórico dele? <button class="btn sm" data-act="tDelYes" data-id="${t.id}">remover</button> <button class="btn sm ghost" data-act="noConf">cancelar</button></div>`;
      if (UI.editT === t.id) r += editorTopico(t);
      return r;
    }).join('');
    if (UI.editT === 'novo:' + c.id) body += editorTopico({ id: 'novo', ciclo_id: c.id, num: c.numero + '.' + (ts.length + 1), titulo: '', curso: '', link: '', estimativa_dias: 3, pratica_curta: '', pratica_longa: '', objetivo: '', trilha: 'dev', tipo: 'principal', inicia_apos: null, termina_antes_de: null, status: 'pendente' });
    body += `<div class="btns" style="margin-top:12px"><button class="btn sm" data-act="tNovo" data-id="${c.id}">+ assunto</button></div>`;
    h += term(`fase_${c.numero}.yml`, body);
  });
  h += UI.editC === 'novo' ? term('nova_fase.yml', editorCiclo({ id: 'novo', nome: '', objetivo: '', marco: '', semanas: 0, status: 'pendente' })) : `<div class="btns"><button class="btn" data-act="cNovo">+ nova fase</button></div>`;
  return h;
}
function editorCiclo(c) {
  return `<div class="editor"><div class="form">
    <div class="field"><label for="ecNome">nome</label><input id="ecNome" value="${esc(c.nome)}"></div>
    <div class="field"><label for="ecObj">objetivo</label><textarea id="ecObj">${esc(c.objetivo)}</textarea></div>
    <div class="row2"><div class="field"><label for="ecMarco">marco ao concluir</label><input id="ecMarco" value="${esc(c.marco)}"></div>
    <div class="field"><label for="ecSem">duração (semanas)</label><input id="ecSem" type="number" min="0" max="52" value="${c.semanas || 0}"></div></div>
    <label class="note"><input type="checkbox" id="ecCont" ${c.continuo ? 'checked' : ''}> contínua (em paralelo, não bloqueia as fases)</label>
    ${c.status === 'concluido' ? '<label class="note"><input type="checkbox" id="ecReabrir"> reabrir a fase</label>' : ''}
    <div class="btns"><button class="btn pri" data-act="cSalvar" data-id="${c.id}">salvar</button><button class="btn ghost" data-act="edFechar">cancelar</button></div>
  </div></div>`;
}
function editorTopico(t) {
  const outros = S.topicos.filter(x => x.ciclo_id === t.ciclo_id && x.id !== t.id).sort((a, b) => a.ordem - b.ordem);
  const sel = (id, val, proj) => `<select id="${id}"><option value="">—</option>${proj ? `<option value="projeto" ${val === 'projeto' ? 'selected' : ''}>projeto da fase</option>` : ''}${outros.map(x => `<option value="${x.id}" ${x.id === val ? 'selected' : ''}>${esc(nomeTop(x))}</option>`).join('')}</select>`;
  return `<div class="editor"><div class="form">
    <div class="row3"><div class="field"><label for="etNum">número</label><input id="etNum" value="${esc(t.num)}"></div>
      <div class="field"><label for="etCic">fase</label><select id="etCic">${ciclos().map(c => `<option value="${c.id}" ${c.id === t.ciclo_id ? 'selected' : ''}>${rotulo(c)} · ${esc(c.nome)}</option>`).join('')}</select></div>
      <div class="field"><label for="etEst">estimativa (dias)</label><input id="etEst" type="number" min="1" max="60" value="${t.estimativa_dias}"></div></div>
    <div class="field"><label for="etTit">tema</label><input id="etTit" value="${esc(t.titulo)}"></div>
    <div class="field"><label for="etObj">objetivo</label><input id="etObj" value="${esc(t.objetivo || '')}"></div>
    <div class="row2"><div class="field"><label for="etCur">curso / aula</label><input id="etCur" value="${esc(t.curso)}"></div>
      <div class="field"><label for="etLink">link</label><input id="etLink" value="${esc(t.link)}"></div></div>
    <div class="row2"><div class="field"><label for="etPc">prática curta (≈30 min)</label><input id="etPc" value="${esc(t.pratica_curta)}"></div>
      <div class="field"><label for="etPl">prática longa (1h+)</label><input id="etPl" value="${esc(t.pratica_longa)}"></div></div>
    <div class="row3"><div class="field"><label for="etTr">trilha</label><select id="etTr">${Object.entries(TRILHAS).filter(([k]) => k !== 'programacao').map(([k, v]) => `<option value="${k}" ${t.trilha === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></div>
      <div class="field"><label for="etTipo">tipo</label><select id="etTipo"><option value="principal" ${t.tipo === 'principal' ? 'selected' : ''}>principal</option><option value="paralelo" ${t.tipo === 'paralelo' ? 'selected' : ''}>paralelo</option><option value="projeto" ${t.tipo === 'projeto' ? 'selected' : ''}>mini-projeto (avaliado)</option></select></div>
      <div class="field"><label for="etSt">status</label><select id="etSt">${['pendente', 'em_andamento', 'concluido'].map(s => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s.replace('_', ' ')}</option>`).join('')}</select></div></div>
    <div class="row2"><div class="field"><label for="etIni">paralelo: começa depois de</label>${sel('etIni', t.inicia_apos, false)}</div>
      <div class="field"><label for="etFim">paralelo: termina antes de</label>${sel('etFim', t.termina_antes_de, true)}</div></div>
    <div class="btns"><button class="btn pri" data-act="tSalvar" data-id="${t.id}">salvar</button><button class="btn ghost" data-act="edFechar">cancelar</button></div>
  </div></div>`;
}
function reordenar(lista, id, dir) {
  const i = lista.findIndex(x => x.id === id), j = i + dir;
  if (i < 0 || j < 0 || j >= lista.length) return;
  [lista[i], lista[j]] = [lista[j], lista[i]];
  lista.forEach((x, k) => { x.ordem = k + 1; });
}

/* ---------- EXPORTAR ---------- */
function linhasExport() {
  return S.sessoes.slice().sort((a, b) => a.data.localeCompare(b.data)).map(s => {
    const t = top(s.topico_id), c = t && cic(t.ciclo_id);
    return { topico: t ? t.num + ' ' + t.titulo : s.topico_id, fase: c ? rotulo(c) : '', tipo: t && t.tipo === 'projeto' ? 'mini-projeto' : 'assunto', curso: t ? t.curso : '', data: s.data, tempo: s.tempo, acertos: s.acertos, total: s.total, nota: s.total ? s.acertos + '/' + s.total : '', concluiu: !!s.concluiu };
  });
}
const csvCel = v => /[;"\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
function csv() {
  const L = linhasExport(), cols = ['topico', 'fase', 'tipo', 'curso', 'data', 'tempo', 'acertos', 'total', 'nota', 'concluiu'];
  return [cols.join(';'), ...L.map(r => cols.map(k => csvCel(r[k])).join(';'))].join('\n');
}
function textoRevisa() {
  const ids = [...new Set(S.sessoes.map(s => s.topico_id))];
  return ids.map(id => {
    const t = top(id); if (!t) return '';
    const u = ultima(id);
    return `[${t.num}] ${t.titulo}\t${t.curso}${u ? ' — nota ' + u.acertos + '/' + u.total + ' em ' + dm(u.data) : ''}`;
  }).filter(Boolean).join('\n');
}
function vExportar() {
  const n = S.sessoes.length, txt = textoRevisa();
  let h = cab('exportar', 'Exportar para o Revisa', 'As revisões ficam no Revisa. Daqui saem as sessões com tópico, data e nota, em JSON ou CSV, e o texto abaixo cola direto em "Adicionar vários de uma vez" num baralho do Revisa.');
  h += term('export.sh', `<p class="note">${plural(n, 'sessão registrada', 'sessões registradas')}</p>
    <div class="btns"><button class="btn pri" data-act="expJson" ${n ? '' : 'disabled'}>↓ revisa.json</button><button class="btn" data-act="expCsv" ${n ? '' : 'disabled'}>↓ revisa.csv</button></div>`);
  h += term('revisa_cards.txt', txt ? `<p class="note">Um card por assunto estudado (mini-projetos incluídos): frente = tópico, verso = curso e última nota.</p><pre class="code">${esc(txt)}</pre><div class="btns"><button class="btn" data-act="copiar">copiar</button></div>` : '<div class="empty">registre uma sessão para gerar os cards</div>');
  h += term('backup.sh', `<p class="note">O backup guarda tudo: roteiro editado e sessões. Use para levar para outro computador ou guardar uma cópia.</p><div class="btns"><button class="btn" data-act="backup">↓ backup completo</button><button class="btn ghost" data-act="restore">↑ restaurar backup</button></div>`);
  return h;
}
function baixar(nome, conteudo, tipo) {
  const b = new Blob([conteudo], { type: tipo }), a = document.createElement('a');
  a.href = URL.createObjectURL(b); a.download = nome; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- ações ---------- */
function lerCampos() {
  const f = UI.f || (UI.f = {});
  const top_ = $('#fTop'), dt = $('#fData');
  if (top_) f.topico = top_.value;
  if (dt) f.data = dt.value || hoje();
}
const A = {
  go(e) { UI.view = e.dataset.v; UI.extra = null; document.body.classList.remove('menu-open'); render(); scrollTo(0, 0); },
  verCiclo(e) { UI.view = 'progresso'; document.body.classList.remove('menu-open'); render(); const el = document.getElementById('ciclo-' + e.dataset.id); if (el) el.scrollIntoView({ block: 'start' }); },
  menu() { document.body.classList.toggle('menu-open'); },
  tempo(e) { S.prefs.tempo = e.dataset.t; salvar(); UI.form = null; render(); },
  abrirForm(e) { UI.form = e.dataset.id; UI.f = { topico: e.dataset.id, tempo: S.prefs.tempo, status: 'em_andamento', acertos: null }; UI.extra = null; render(); },
  fecharForm() { UI.form = null; render(); },
  fTempo(e) { lerCampos(); UI.f.tempo = e.dataset.t; render(); },
  fStatus(e) { lerCampos(); UI.f.status = e.dataset.s; render(); },
  fNota(e) { lerCampos(); UI.f.acertos = +e.dataset.n; render(); },
  salvarSessao() {
    lerCampos();
    const f = UI.f, t = top(f.topico);
    if (!t) return;
    if (f.acertos == null) { toast('Informe a nota prática.'); return; }
    const total = f.tempo === 'curto' ? 3 : 5, acertos = Math.min(f.acertos, total), data = f.data || hoje();
    const conc = f.status === 'concluido';
    S.sessoes.push({ id: uid('s'), topico_id: t.id, data, tempo: f.tempo, acertos, total, concluiu: conc });
    t.status = conc ? 'concluido' : 'em_andamento';
    const c = cic(t.ciclo_id); if (c && c.status === 'pendente') c.status = 'em_andamento';
    let msg = conc ? 'Assunto concluído!' : 'Sessão salva.';
    if (c && !c.continuo && conc && tops(c.id).every(feito)) {
      c.status = 'concluido'; c.concluido_em = data;
      msg = `${rotulo(c)} fechada!${c.marco ? ' Marco: ' + c.marco : ''}`;
    }
    salvar();
    UI.form = null; UI.f = null;
    UI.extra = conc ? nomeTop(t) : null;
    toast(msg);
    render(); scrollTo(0, 0);
  },
  projetoFeito(e) {
    const c = cic(e.dataset.id); if (!c) return;
    c.status = 'concluido'; c.concluido_em = hoje(); salvar();
    const n = cicloAtual();
    toast(`${rotulo(c)} fechada!${c.marco ? ' Marco: ' + c.marco : n ? ' Próxima: ' + rotulo(n) + '.' : ''}`);
    render();
  },
  /* edição */
  cUp(e) { reordenar(ciclos(), e.dataset.id, -1); salvar(); render(); },
  cDown(e) { reordenar(ciclos(), e.dataset.id, 1); salvar(); render(); },
  cEdit(e) { UI.editC = UI.editC === e.dataset.id ? null : e.dataset.id; UI.editT = null; render(); },
  cNovo() { UI.editC = 'novo'; UI.editT = null; render(); },
  cDel(e) { UI.confirma = 'c' + e.dataset.id; render(); },
  cDelYes(e) {
    const id = e.dataset.id, tids = new Set(tops(id).map(t => t.id));
    S.ciclos = S.ciclos.filter(c => c.id !== id);
    S.topicos = S.topicos.filter(t => !tids.has(t.id));
    S.sessoes = S.sessoes.filter(s => !tids.has(s.topico_id));
    S.revisoes = S.revisoes.filter(r => !tids.has(r.topico_id));
    ciclos().forEach((c, k) => { c.ordem = k + 1; });
    UI.confirma = null; salvar(); toast('Fase removida.'); render();
  },
  cSalvar(e) {
    const nome = $('#ecNome').value.trim();
    if (!nome) { toast('Dê um nome à fase.'); return; }
    let c = cic(e.dataset.id);
    if (!c) {
      c = { id: uid('c'), ordem: S.ciclos.length + 1, numero: String(Math.max(0, ...S.ciclos.map(x => +x.numero || 0)) + 1), status: 'pendente' };
      S.ciclos.push(c);
    }
    c.nome = nome; c.objetivo = $('#ecObj').value.trim(); c.marco = $('#ecMarco').value.trim(); c.semanas = Math.max(0, +$('#ecSem').value || 0); c.continuo = $('#ecCont').checked;
    const re = $('#ecReabrir'); if (re && re.checked) { c.status = 'em_andamento'; delete c.concluido_em; }
    UI.editC = null; salvar(); toast('Fase salva.'); render();
  },
  tUp(e) { const t = top(e.dataset.id); reordenar(tops(t.ciclo_id), t.id, -1); salvar(); render(); },
  tDown(e) { const t = top(e.dataset.id); reordenar(tops(t.ciclo_id), t.id, 1); salvar(); render(); },
  tEdit(e) { UI.editT = UI.editT === e.dataset.id ? null : e.dataset.id; UI.editC = null; render(); },
  tNovo(e) { UI.editT = 'novo:' + e.dataset.id; UI.editC = null; render(); },
  tDel(e) { UI.confirma = 't' + e.dataset.id; render(); },
  tDelYes(e) {
    const id = e.dataset.id, t = top(id);
    S.topicos = S.topicos.filter(x => x.id !== id);
    S.sessoes = S.sessoes.filter(s => s.topico_id !== id);
    S.revisoes = S.revisoes.filter(r => r.topico_id !== id);
    S.topicos.forEach(x => { if (x.inicia_apos === id) x.inicia_apos = null; if (x.termina_antes_de === id) x.termina_antes_de = null; });
    if (t) tops(t.ciclo_id).forEach((x, k) => { x.ordem = k + 1; });
    UI.confirma = null; salvar(); toast('Assunto removido.'); render();
  },
  tSalvar(e) {
    const tit = $('#etTit').value.trim();
    if (!tit) { toast('Dê um tema ao assunto.'); return; }
    let t = top(e.dataset.id);
    const cid = $('#etCic').value;
    if (!t) { t = { id: uid('t'), ciclo_id: cid, ordem: tops(cid).length + 1 }; S.topicos.push(t); }
    else if (t.ciclo_id !== cid) { t.ciclo_id = cid; t.ordem = tops(cid).length + 1; }
    Object.assign(t, {
      num: $('#etNum').value.trim() || '?', titulo: tit, objetivo: $('#etObj').value.trim(), curso: $('#etCur').value.trim(), link: $('#etLink').value.trim(),
      estimativa_dias: Math.max(1, +$('#etEst').value || 1), pratica_curta: $('#etPc').value.trim(), pratica_longa: $('#etPl').value.trim(),
      trilha: $('#etTr').value, tipo: $('#etTipo').value, status: $('#etSt').value,
      inicia_apos: $('#etIni').value || null, termina_antes_de: $('#etFim').value || null
    });
    S.ciclos.forEach(c => tops(c.id).forEach((x, k) => { x.ordem = k + 1; }));
    UI.editT = null; salvar(); toast('Assunto salvo.'); render();
  },
  edFechar() { UI.editT = null; UI.editC = null; render(); },
  noConf() { UI.confirma = null; render(); },
  /* exportar e backup */
  expJson() { baixar('revisa-informatica-' + hoje() + '.json', JSON.stringify({ origem: 'roteiro-informatica', gerado_em: hoje(), sessoes: linhasExport() }, null, 2), 'application/json'); },
  expCsv() { baixar('revisa-informatica-' + hoje() + '.csv', '﻿' + csv(), 'text/csv;charset=utf-8'); },
  copiar() { navigator.clipboard.writeText(textoRevisa()).then(() => toast('Copiado.'), () => toast('Não deu para copiar.')); },
  backup() { baixar('roteiro-informatica-backup-' + hoje() + '.json', JSON.stringify(S, null, 2), 'application/json'); },
  restore() { $('#file').click(); },
  reset() { $('#resetAsk').hidden = false; },
  resetNo() { $('#resetAsk').hidden = true; },
  resetYes() { S = novoEstado(); salvar(); $('#resetAsk').hidden = true; UI.view = 'hoje'; toast('Tudo zerado.'); render(); },
  theme(e) {
    const t = e.dataset.t;
    if (t === 'noite') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
    store.set(KTEMA, t); render();
  },
  install() { if (instalar) { instalar.prompt(); instalar = null; $('#installBtn').hidden = true; } }
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && A[el.dataset.act]) { e.preventDefault(); A[el.dataset.act](el); }
});
document.addEventListener('change', e => { if (e.target.id === 'fTop') lerCampos(); });
$('#file').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  f.text().then(txt => {
    const o = JSON.parse(txt);
    if (!o || !Array.isArray(o.ciclos) || !Array.isArray(o.topicos)) throw new Error('formato');
    o.sessoes = o.sessoes || []; o.revisoes = o.revisoes || []; o.prefs = o.prefs || { tempo: 'curto' };
    S = o; salvar(); toast('Backup restaurado.'); render();
  }).catch(() => toast('Arquivo inválido.'));
  e.target.value = '';
});

let instalar = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalar = e; $('#installBtn').hidden = false; });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});

render();
})();
