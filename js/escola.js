/* =====================================================================
   ESCOLA: separador «Escola» da Área do professor, com as aplicações do
   agrupamento. Endereços tirados da «AEFA - Plataforma Digital v2.4»
   (11/12/2026), feita pelo diretor. São só ligações: aqui não se guarda
   nada do que lá está. Quando sair uma versão nova, atualizar esta lista.
   { t: nome, ic: desenho, u: endereço, d: para que serve, e: como se entra }
   ===================================================================== */
var ESCOLA_VERSAO = '2.4, de 11/12/2026';
var ESCOLA_CONTA = 'Conta @aefarruda.pt';
var ESCOLA = [
  { t: 'INOVAR Alunos', ic: 'inovar', u: 'https://aefarruda.inovarmais.com/Alunos/Inicial.wgx', d: 'Sumários, faltas, avaliações e processos dos alunos.', e: 'Utilizador e senha do INOVAR' },
  { t: 'GIRA', ic: 'gira', u: 'https://script.google.com/a/macros/aefarruda.pt/s/AKfycbyY0MjySEAl9iTAPD5twiesmMRgldIvtGG56mG1L2N2tISzB5BzC-X9YMpR0o7Ne5z9/exec', d: 'Participar uma ocorrência e acompanhar as que já fizeste.', e: ESCOLA_CONTA },
  { t: 'EMAEI', ic: 'emaei', u: 'https://script.google.com/a/macros/aefarruda.pt/s/AKfycbyIgs4xlJ8WeYiI3ztPUZk3CDPW5NTJ-vTgqYvyetrOwUyl3VBiAwyjioL_3kNU5bqu/exec', d: 'Fichas de monitorização das medidas de suporte, por período. Para a EMAEI e os diretores de turma.', e: ESCOLA_CONTA },
  { t: 'Atas e convocatórias', ic: 'atas', u: 'https://script.google.com/a/macros/aefarruda.pt/s/AKfycbx18EJcM7wc7XjnnIDx5AVBFlALBzNQKS28M3zAiZYTMyhYvwJ63aGRGOrTPHCpw4-b/exec', d: 'Fazer atas e convocatórias em Word, com o modelo do agrupamento.', e: ESCOLA_CONTA },
  { t: 'Documentos timbrados', ic: 'timbrado', u: 'https://script.google.com/a/macros/aefarruda.pt/s/AKfycbxZzS8PACs6L-TW8Oi9CwsstDh7Yhi1F8N1yxBWcERpDTQH-k31LQSnG-X5hoClfa12/exec', d: 'Ofícios, informações e outros documentos em papel timbrado.', e: ESCOLA_CONTA },
  { t: 'Suporte informático', ic: 'suporte', u: 'https://suporte.bmwt.pt/support/tickets/new', d: 'Pedir ajuda para computadores, projetores, rede, impressoras e contas (BMWT).', e: 'Página da empresa de suporte' },
  { t: 'Portal do Agrupamento', ic: 'portal', u: 'https://aefarruda.pt/', d: 'Notícias, exames, documentos orientadores e contactos.', e: 'Aberto a todos, sem conta' }
];
/* Endereço de uma aplicação, para a página Links usar o mesmo sem o repetir. */
function escolaUrl(ic) { return ESCOLA.filter(function (l) { return l.ic === ic; })[0].u; }
/* Ícones de linha, com o mesmo traço dos do Início (função icone, em js/app.js). */
var ESCOLA_ICONES = {
  inovar: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.6c2.1.8 3.5 2.7 3.5 5.4"/>',
  gira: '<path d="M12 4L2.8 20h18.4zM12 10v4.5M12 17.3v.2"/>',
  emaei: '<path d="M8 5H5v16h14V5h-3M8 3h8v4H8zM8.5 14l2.5 2.5 4.5-4.5"/>',
  atas: '<path d="M7 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7zM4.5 7H7M4.5 12H7M4.5 17H7M10.5 8h5M10.5 12h5M10.5 16h3"/>',
  timbrado: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 8h2.5M9 12h6M9 16h6"/>',
  suporte: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
  portal: '<path d="M3 10l9-6 9 6M5 10v10h14V10M10 20v-5h4v5M3 20h18"/>'
};
function vistaEscola(pc) {
  pc.innerHTML = '<p class="imp-intro" style="margin-bottom:18px">As aplicações do agrupamento. Abrem noutro separador.</p><div class="atalhos esc-g">' + ESCOLA.map(function (l) {
    return '<a class="atalho" href="' + esc(l.u) + '" target="_blank" rel="noopener noreferrer"><span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ESCOLA_ICONES[l.ic] + '</svg></span><span><h3>' + esc(l.t) + '</h3><p>' + esc(l.d) + '</p><small>' + esc(l.e) + '</small></span></a>';
  }).join('') + '</div><p style="color:var(--ink2);font-size:14px;margin:18px 0 0">Endereços da Plataforma Digital do agrupamento, versão ' + esc(ESCOLA_VERSAO) + '.</p>';
}
