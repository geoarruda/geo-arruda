/* =====================================================================
   VERSÃO NOVA DO SITE, SEM ESPERAR
   O GitHub Pages manda o navegador guardar cada ficheiro 10 minutos. Este
   programa corre no navegador, entre o site e a internet: antes de usar um
   ficheiro guardado, pergunta ao servidor se mudou. Se não mudou, usa o
   guardado (a pergunta é minúscula); se mudou, vai buscar o novo.
   Sem ligação, usa o que estiver guardado.
   Não há números de versão para atualizar. Ligado em js/versao.js.
   ===================================================================== */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  /* Só os ficheiros do site: Firebase, letras e outros sítios seguem como sempre. */
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.cache === 'no-store' || r.cache === 'reload') return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).catch(function (erro) {
    if (r.signal && r.signal.aborted) throw erro;
    return fetch(r, { cache: 'force-cache' });
  }));
});
