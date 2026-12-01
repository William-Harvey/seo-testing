(function () {
  var v = {"a": {"w": [80, 108, 105, 112, 108, 97, 113, 114, 105, 116, 104, 122, 101, 120], "b": "In 1879, a ferry pilot from a harbour town gave the patient greenhouse the name ", "a": "."}, "b": {"w": [66, 114, 105, 113, 100, 114, 111, 117, 113, 114, 105, 116, 104, 109, 117, 113], "b": "", "a": " is what a clockmaker wrote on a map of a hill village beside a hollow workshop in 1958."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-035');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-035-EXECUTED');
  tile.setAttribute('aria-label', 'Square 035: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-035';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
