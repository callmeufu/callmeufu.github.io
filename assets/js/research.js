// Research themes: hovering a bubble previews its description; clicking pins it.
(function () {
  var bubbles = document.querySelectorAll('.bubble');
  var panels = document.querySelectorAll('.theme');
  var hint = document.querySelector('.hint');
  var pinned = null;

  function show(id) {
    panels.forEach(function (p) { p.hidden = p.id !== id; });
    bubbles.forEach(function (b) {
      var on = b.dataset.theme === id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (hint) hint.hidden = !!id;
  }

  bubbles.forEach(function (b) {
    b.addEventListener('mouseenter', function () { show(b.dataset.theme); });
    b.addEventListener('mouseleave', function () { show(pinned); });
    b.addEventListener('click', function () {
      pinned = pinned === b.dataset.theme ? null : b.dataset.theme;
      show(pinned);
      if (pinned) history.replaceState(null, '', '#' + pinned);
    });
  });

  // Open a theme directly from a link such as research.html#geohealth
  var start = location.hash.slice(1);
  pinned = document.getElementById(start) && start !== '' ? start : null;
  show(pinned);
})();
