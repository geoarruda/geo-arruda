/* =====================================================================
   AVALIAÇÃO (Área do professor): questões-aula (QA) e fichas de avaliação (FA), arrumadas por conteúdo.
   Os ficheiros estão em avaliacao/<nome do ficheiro>.bin, cifrados (AES-256-GCM: 12 bytes iniciais + conteúdo),
   porque o repositório é público e os alunos não podem ver as provas nem as correções.
   A chave é colada uma vez pelo professor e fica em config/privado, que só os professores autorizados leem.
   NUNCA pôr a chave, as provas ou as correções abertas neste repositório.
   Cada entrada tem 8 ficheiros: <id>, <id>_CORRECAO, <id>_ADAPTADA e <id>_ADAPTADA_CORRECAO, em .pdf e .docx.
   ===================================================================== */
var AVALIACOES = [
  { id: 'GEO_8ANO_QA01_URBANIZACAO_A', tipo: 'QA', bloco: 'Cidades', tema: 'Espaços urbanos e urbanização', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA02_URBANIZACAO_B', tipo: 'QA', bloco: 'Cidades', tema: 'Espaços urbanos e urbanização', ex: 'B', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA03_ORGANIZACAO_CIDADES_A', tipo: 'QA', bloco: 'Cidades', tema: 'Organização e problemas das cidades', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA04_ORGANIZACAO_CIDADES_B', tipo: 'QA', bloco: 'Cidades', tema: 'Organização e problemas das cidades', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA05_CIDADES_GERAL_A', tipo: 'QA', bloco: 'Cidades', tema: 'Cidades: matéria toda', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA06_RECURSOS_SETORES_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setores de atividade', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA07_RECURSOS_SETORES_B', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setores de atividade', ex: 'B', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA08_AGRICULTURA_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Agricultura e pecuária', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA09_AGRICULTURA_B', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Agricultura e pecuária', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA10_PESCA_FLORESTA_MINAS_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Pesca, floresta e minas', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA11_PESCA_FLORESTA_MINAS_B', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Pesca, floresta e minas', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA12_INDUSTRIA_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA13_INDUSTRIA_B', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA14_COMERCIO_TURISMO_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Comércio, serviços e turismo', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA15_COMERCIO_TURISMO_B', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Comércio, serviços e turismo', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA16_TRANSPORTES_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Transportes e telecomunicações', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA17_TRANSPORTES_B', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Transportes e telecomunicações', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_FA01_CIDADES_A', tipo: 'FA', bloco: 'Cidades', tema: 'Áreas de fixação humana: as cidades', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA02_CIDADES_B', tipo: 'FA', bloco: 'Cidades', tema: 'Áreas de fixação humana: as cidades', ex: 'B', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA03_RECURSOS_SETOR_PRIMARIO_A', tipo: 'FA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setor primário', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA04_RECURSOS_SETOR_PRIMARIO_B', tipo: 'FA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setor primário', ex: 'B', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA05_INDUSTRIA_SERVICOS_TRANSPORTES_A', tipo: 'FA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria, serviços e transportes', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA06_INDUSTRIA_SERVICOS_TRANSPORTES_B', tipo: 'FA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria, serviços e transportes', ex: 'B', min: 45, pag: 4 }
];
var AVA = { tipo: 'QA' };

async function avaAbrir(nome, chave) {
  var r = await fetch('avaliacao/' + nome + '.bin');
  if (!r.ok) throw new Error('ficheiro');
  var b = new Uint8Array(await r.arrayBuffer());
  try {
    var bruta = Uint8Array.from(atob(chave.replace(/-/g, '+').replace(/_/g, '/')), function (c) { return c.charCodeAt(0); });
    var k = await crypto.subtle.importKey('raw', bruta, 'AES-GCM', false, ['decrypt']);
    return await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12), additionalData: new TextEncoder().encode(nome) }, k, b.slice(12));
  } catch (e) { throw new Error('chave'); }
}
function avaErro(e) { return e.message === 'chave' ? 'A chave não está certa. Copia-a outra vez, sem espaços.' : 'Não foi possível abrir o ficheiro. Verifica a internet e tenta outra vez.'; }
async function avaFicheiro(nome) {
  var pdf = /\.pdf$/.test(nome), j = pdf ? window.open('', '_blank') : null;   // a janela abre logo no clique, para o navegador não a bloquear
  if (j) j.document.write('<title>A abrir…</title><p style="font:18px sans-serif;padding:20px">A abrir…</p>');
  try {
    var url = URL.createObjectURL(new Blob([await avaAbrir(nome, cfgPriv().chaveAvaliacao)], { type: pdf ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }));
    if (j) j.location.replace(url);
    else { var a = document.createElement('a'); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); }
    setTimeout(function () { URL.revokeObjectURL(url); }, 600000);
  } catch (e) { console.warn(e); if (j) j.close(); toast(avaErro(e)); }
}
function avaLinha(nome, base, rotulo) {
  return '<div class="ava-linha"><span>' + rotulo + '</span><button class="btn p s" data-f="' + base + '.pdf" aria-label="PDF, ' + esc(nome) + ', ' + rotulo + '">PDF</button><button class="btn o s" data-f="' + base + '.docx" aria-label="Word, ' + esc(nome) + ', ' + rotulo + '">Word</button></div>';
}
function avaCartao(a) {
  var n = a.tema + ', exemplar ' + a.ex;
  return '<article class="imp-cartao ava-cartao"><h3>Exemplar ' + a.ex + '</h3><div class="meta"><span class="etq">' + a.min + ' min</span><span class="etq">' + a.pag + ' páginas</span></div>' +
    avaLinha(n, a.id, 'Turma') + avaLinha(n, a.id + '_ADAPTADA', 'NEE') +
    '<div class="ava-cor"><b>Correção · só professor</b>' + avaLinha(n, a.id + '_CORRECAO', 'Turma') + avaLinha(n, a.id + '_ADAPTADA_CORRECAO', 'NEE') + '</div></article>';
}
function vistaAvaliacao(pc) {
  if (!cfgPriv().chaveAvaliacao) return avaChave(pc);
  var l = AVALIACOES.filter(function (a) { return a.tipo === AVA.tipo; }), unicos = function (v, c) { return v.map(function (x) { return x[c]; }).filter(function (x, i, t) { return t.indexOf(x) === i; }); };
  pc.innerHTML = '<div class="filtros">' + [['QA', 'QA'], ['FA', 'Fichas de avaliação']].map(function (t) { return '<button class="chip' + (AVA.tipo === t[0] ? ' on' : '') + '" data-tipo="' + t[0] + '" aria-pressed="' + (AVA.tipo === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<p class="imp-intro">8.º ano. O PDF abre pronto a imprimir (frente e verso) e o Word descarrega-se para mudares o que quiseres. Os exemplares A e B têm perguntas diferentes sobre a mesma matéria.</p>' +
    unicos(l, 'bloco').map(function (b) {
      var x = l.filter(function (a) { return a.bloco === b; });
      return '<h2 class="imp-g">' + esc(b) + '</h2><div class="fic-temas">' + unicos(x, 'tema').map(function (t) { return '<section><h3 class="fic-tema">' + esc(t) + '</h3><div class="fic-cartoes">' + x.filter(function (a) { return a.tema === t; }).map(avaCartao).join('') + '</div></section>'; }).join('') + '</div>';
    }).join('') + '<p class="teclas" style="margin-top:28px"><button class="btn o s" id="avTroca">Mudar a chave</button></p>';
  $$('[data-tipo]', pc).forEach(function (b) { b.onclick = function () { AVA.tipo = b.dataset.tipo; vistaAvaliacao(pc); }; });
  $$('[data-f]', pc).forEach(function (b) { b.onclick = async function () { b.disabled = true; await avaFicheiro(b.dataset.f); b.disabled = false; }; });
  $('#avTroca', pc).onclick = function () { avaChave(pc); };
}
function avaChave(pc) {
  pc.innerHTML = '<div style="max-width:560px"><div class="aviso">As provas e as correções estão fechadas com uma chave, para os alunos não as conseguirem abrir. Cola-a aqui uma vez: fica guardada na tua conta e serve em qualquer computador onde entres.</div>' +
    '<form id="avF"><label class="campo"><span>Chave</span><input type="password" id="avC" autocomplete="off" spellcheck="false" required></label><div class="barra-acoes"><button class="btn p">Guardar</button></div><p id="avM" class="feed e" style="font-size:16px" role="alert"></p></form></div>';
  $('#avF', pc).onsubmit = async function (e) {
    e.preventDefault(); var c = $('#avC', pc).value.replace(/\s/g, '');
    try { await avaAbrir('verificar', c); } catch (er) { $('#avM', pc).textContent = avaErro(er); return; }
    guardarCfgPriv({ chaveAvaliacao: c }); toast('Chave guardada.'); vistaAvaliacao(pc);
  };
}
