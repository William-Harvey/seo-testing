(function () {
  var v = {"a": {"w": [66, 111, 108, 100, 97, 101, 114, 116, 114, 105, 112, 105, 111], "b": "According to an astronomer, the copper canal in a harbour town has been known as ", "a": " since 1951."}, "b": {"w": [84, 114, 111, 114, 107, 114, 105, 111, 110, 114, 97, 110, 118, 105, 111, 108], "b": "", "a": " is what a ferry pilot wrote on a map of a hill village beside a velvet chapel in 1960."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-028');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-028-EXECUTED');
  tile.setAttribute('aria-label', 'Square 028: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-028';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
