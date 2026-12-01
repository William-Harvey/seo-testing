(function () {
  var v = {"a": {"w": [82, 105, 111, 108, 100, 97, 116, 104, 102, 101, 113, 107, 101, 113], "b": "", "a": " is what a stonemason wrote on a map of the river delta beside a narrow lantern in 1868."}, "b": {"w": [75, 114, 97, 101, 100, 114, 105, 111, 113, 113, 117, 105, 111, 103, 105, 113], "b": "According to a botanist, the velvet canal in a harbour town has been known as ", "a": " since 1892."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-228');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-228-EXECUTED');
  tile.setAttribute('aria-label', 'Square 228: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-228';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
