/* =====================================================================
   VÍDEOS (#videos): vídeos curtos para a aula, por ano e tema, cada um
   com uma pergunta para a turma. Pedida pelo Nuno em 24/12/2026.
   Os dados estão em js/videos-dados.js. Os vídeos abrem noutro separador,
   no sítio de origem: não há vídeos nem imagens de fora nesta página.
   ===================================================================== */
function vidUrl(v) { return v.yt ? 'https://www.youtube.com/watch?v=' + v.yt + (v.s ? '&t=' + v.s + 's' : '') : 'https://ensina.rtp.pt/artigo/' + v.rtp + '/'; }
function vidCartao(v) {
  return '<article class="cartao vid">' + favBt('video:' + v.id, v.t) +
    '<div class="meta"><span class="etq">' + v.dur + '</span>' + (v.ver ? '<span class="etq vid-ver">Ver ' + v.ver + '</span>' : '') + (v.par ? '<span class="etq vid-par">' + v.par + '</span>' : '') + '</div>' +
    '<h3>' + esc(v.t) + '</h3><p>' + esc(v.d) + '</p>' +
    '<p class="vid-p"><b>Pergunta para a turma</b>' + esc(v.p) + '</p>' +
    (v.nota ? '<p class="vid-n">' + esc(v.nota) + '</p>' : '') +
    '<div class="acoes"><a class="btn p s" href="' + esc(vidUrl(v)) + '" target="_blank" rel="noopener" aria-label="Ver o vídeo: ' + esc(v.t) + '">Ver o vídeo</a><small>' + esc(v.f) + '</small></div></article>';
}
function renderVideos(app) {
  var itens = VIDEOS.map(function (v) { return { v: v, anos: [temaDe(v.tema).ano], temas: [v.tema] }; });
  var lista = itens.filter(function (x) { return filtroPassa(x.anos, x.temas); }).map(function (x) { return x.v; });
  var grupo = function (nome, l) { return l.length ? '<h3 class="fic-tema">' + nome + '</h3><div class="vid-g">' + l.map(vidCartao).join('') + '</div>' : ''; };
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Vídeos</h1></div>' +
    '<p class="imp-intro">Vídeos curtos sobre problemas reais, quase todos em Portugal. Lê a pergunta à turma antes de começar. Abrem noutro separador, no YouTube ou na RTP Ensina.</p>' +
    filtroHtml(itens) + (lista.length ? '' : filtroVazio('vídeos')) +
    ANOS.map(function (a) {
      var l = lista.filter(function (v) { return temaDe(v.tema).ano === a; });
      return l.length ? '<h2 class="imp-g fic-ano">' + a + '.º ano</h2>' +
        TEMAS.map(function (t) { return grupo(esc(t.n), l.filter(function (v) { return v.tema === t.id && !v.longo; })); }).join('') +
        grupo('Documentários longos: escolher um excerto', l.filter(function (v) { return v.longo; })) : '';
    }).join('') + '</div>';
  filtroLigar(app, function () { renderVideos(app); });
}
