// Ersetzt die Vorschau erst beim Klick durch den YouTube-Player (youtube-nocookie).
document.querySelectorAll('.video[data-youtube]').forEach(function (box) {
  var id = box.getAttribute('data-youtube');
  var btn = box.querySelector('button');
  btn.style.backgroundImage = 'url(https://i.ytimg.com/vi/' + id + '/hqdefault.jpg)';
  btn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = btn.getAttribute('aria-label') || 'Video';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    box.replaceChild(f, btn);
  });
});
