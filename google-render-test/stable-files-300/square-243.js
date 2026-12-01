(function () {
  var v = {"a": {"w": [81, 117, 111, 117, 108, 107, 114, 101, 113, 107, 105, 110, 102, 101, 113], "b": "", "a": " is what a stonemason wrote on a map of a market town beside a woollen chapel in 1948."}, "b": {"w": [83, 111, 110, 122, 97, 113, 122, 108, 111, 117, 100, 101, 114], "b": "Locals still call the stubborn glasshouse in a hill village ", "a": ", a name first used by a botanist in 1830."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-243');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-243-EXECUTED');
  tile.setAttribute('aria-label', 'Square 243: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-243';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
