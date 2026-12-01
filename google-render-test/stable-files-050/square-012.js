(function () {
  var v = {"a": {"w": [68, 97, 108, 114, 105, 116, 104, 102, 111, 117, 110, 112, 108, 97, 108], "b": "", "a": " is what a cartographer wrote on a map of a market town beside a patient clock tower in 1813."}, "b": {"w": [68, 114, 101, 98, 111, 117, 110, 98, 114, 111, 107, 117, 120], "b": "According to a bookbinder, the glassy pier in the old quarter has been known as ", "a": " since 1886."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-012');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-012-EXECUTED');
  tile.setAttribute('aria-label', 'Square 012: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-012';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
