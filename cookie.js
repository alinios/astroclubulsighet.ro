// Informare despre cookie-uri. Închiderea este reținută doar pentru fila curentă.
(function () {
  if (document.querySelector('.cookie-page')) return;
  try { if (sessionStorage.getItem('cookie-notice')) return; } catch (e) {}
  var notice = document.createElement('aside');
  notice.className = 'cookie-notice';
  notice.setAttribute('aria-label', 'Informare despre cookie-uri');
  notice.innerHTML = '<p>Acest site folosește numai tehnologii necesare funcționării și securității sale. Fără analiză, publicitate sau marketing. <a href="cookie-uri.html">Detalii</a></p><button type="button">Am înțeles</button>';
  notice.querySelector('button').addEventListener('click', function () {
    notice.remove();
    try { sessionStorage.setItem('cookie-notice', 'closed'); } catch (e) {}
  });
  document.body.appendChild(notice);
})();
