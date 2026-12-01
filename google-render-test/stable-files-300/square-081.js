(function () {
  var v = {"a": {"w": [83, 111, 110, 103, 97, 101, 110, 112, 105, 120, 115, 105, 111, 108], "b": "", "a": " is what a cartographer wrote on a map of the old quarter beside a glassy workshop in 1822."}, "b": {"w": [90, 108, 105, 111, 114, 116, 114, 117, 116, 97, 114, 102, 117, 114], "b": "According to an astronomer, the rusty canal in an island off the coast has been known as ", "a": " since 1930."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-081');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-081-EXECUTED');
  tile.setAttribute('aria-label', 'Square 081: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-081';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
