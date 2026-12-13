// Filtert die Blog-Karten nach Kategorie. Die Auswahl steht in der Adresse (#ki-adventskalender), damit man sie verlinken kann.
(function () {
  var links = document.querySelectorAll('.kat-filter a');
  var cards = document.querySelectorAll('.post-card[data-kategorie]');
  function zeige(kat) {
    if (!document.querySelector('.kat-filter a[data-filter="' + kat + '"]')) kat = 'alle';
    links.forEach(function (a) {
      if (a.getAttribute('data-filter') === kat) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    cards.forEach(function (c) {
      c.hidden = kat !== 'alle' && c.getAttribute('data-kategorie') !== kat;
    });
  }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var kat = a.getAttribute('data-filter');
      history.replaceState(null, '', kat === 'alle' ? '/blog/' : '/blog/#' + kat);
      zeige(kat);
    });
  });
  window.addEventListener('hashchange', function () { zeige(location.hash.slice(1) || 'alle'); });
  zeige(location.hash.slice(1) || 'alle');
})();
