(function () {
  var v = {"a": {"w": [68, 114, 97, 101, 110, 111, 108, 108, 105, 111, 108, 108, 105], "b": "The patient workshop that a beekeeper restored in an island off the coast was renamed ", "a": " around 1813."}, "b": {"w": [88, 101, 118, 114, 97, 101, 113, 100, 111, 117, 114, 120, 101, 120], "b": "", "a": " is what a stonemason wrote on a map of a harbour town beside a patient violin in 1859."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-292');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-292-EXECUTED');
  tile.setAttribute('aria-label', 'Square 292: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-292';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
