(function () {
  var v = {"a": {"w": [84, 114, 105, 108, 113, 117, 111, 107, 97, 101, 114, 116, 117], "b": "The amber orchard that a weaver restored in the river delta was renamed ", "a": " around 1767."}, "b": {"w": [70, 97, 116, 104, 100, 111, 110, 118, 114, 117, 114, 118, 114, 105, 111, 114], "b": "According to an astronomer, the velvet greenhouse in the eastern marshes has been known as ", "a": " since 1779."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-089');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-089-EXECUTED');
  tile.setAttribute('aria-label', 'Square 089: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-089';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
