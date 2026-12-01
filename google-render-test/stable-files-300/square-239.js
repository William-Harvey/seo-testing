(function () {
  var v = {"a": {"w": [86, 114, 97, 101, 100, 114, 97, 120, 117, 114, 118, 114, 97, 101], "b": "A dusty orchard in a hill village, built in 1870, took its name ", "a": " from a clockmaker."}, "b": {"w": [88, 111, 117, 108, 115, 105, 111, 110, 98, 114, 105, 116, 114, 111, 108], "b": "In 1878, a weaver from the river delta gave the brittle library the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-239');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-239-EXECUTED');
  tile.setAttribute('aria-label', 'Square 239: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-239';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
