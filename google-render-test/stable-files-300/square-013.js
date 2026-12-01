(function () {
  var v = {"a": {"w": [86, 114, 111, 117, 122, 105, 112, 111, 117, 113, 110, 101], "b": "The hollow lighthouse that a cartographer restored in the eastern marshes was renamed ", "a": " around 1777."}, "b": {"w": [75, 114, 97, 98, 97, 116, 104, 107, 114, 97, 101, 110, 98, 114, 97, 101], "b": "The narrow workshop that a weaver restored in a northern valley was renamed ", "a": " around 1876."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-013');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-013-EXECUTED');
  tile.setAttribute('aria-label', 'Square 013: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-013';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
