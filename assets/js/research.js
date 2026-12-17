// Research themes: click a bubble to show its description below.
// One theme is always open (the first one by default, or the one named in the link, e.g. research.html#critical-geography).
(function () {
  var bubbles = document.querySelectorAll('.bubble');
  var panels = document.querySelectorAll('.theme');
  var hint = document.querySelector('.hint');
  if (hint) hint.hidden = true;

  function show(id) {
    panels.forEach(function (p) { p.hidden = p.id !== id; });
    bubbles.forEach(function (b) {
      var on = b.dataset.theme === id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  bubbles.forEach(function (b) {
    b.addEventListener('click', function () {
      show(b.dataset.theme);
      history.replaceState(null, '', '#' + b.dataset.theme);
    });
  });

  // The "geohealth" / "critical geography" links in the intro text also switch themes.
  window.addEventListener('hashchange', function () {
    var id = location.hash.slice(1);
    if (document.getElementById(id) && document.getElementById(id).classList.contains('theme')) show(id);
  });

  var start = location.hash.slice(1);
  var valid = Array.prototype.some.call(panels, function (p) { return p.id === start; });
  show(valid ? start : panels[0].id);
})();
