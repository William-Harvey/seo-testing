(function () {
  var v = {"a": {"w": [86, 117, 120, 116, 105, 122, 97, 101, 110, 118, 114, 105, 111], "b": "The silver observatory that a ferry pilot restored in a hill village was renamed ", "a": " around 1716."}, "b": {"w": [75, 114, 111, 107, 114, 97, 101, 108, 110, 117, 120, 116, 111, 117, 108], "b": "According to a lighthouse keeper, the faded pier in a hill village has been known as ", "a": " since 1766."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-048');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-048-EXECUTED');
  tile.setAttribute('aria-label', 'Square 048: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-048';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
