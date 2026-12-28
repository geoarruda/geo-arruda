/* Liga o sw.js, que faz aparecer logo a versão nova do site. Se o navegador
   não o permitir (dentro do Claude, por exemplo), o site funciona na mesma. */
(function () {
  try {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {});
  } catch (e) {}
})();
