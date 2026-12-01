(function () {
  var v = {"a": {"w": [86, 111, 117, 110, 116, 114, 111, 117, 110, 113, 117, 111, 110, 116, 117, 120], "b": "A silver chapel in the western moors, built in 1756, took its name ", "a": " from a botanist."}, "b": {"w": [76, 97, 101, 112, 101, 110, 103, 97, 108, 112, 108, 111], "b": "", "a": " is what a ferry pilot wrote on a map of a northern valley beside a crooked orchard in 1783."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-085');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-085-EXECUTED');
  tile.setAttribute('aria-label', 'Square 085: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-085';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
