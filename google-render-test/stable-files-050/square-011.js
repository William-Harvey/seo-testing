(function () {
  var v = {"a": {"w": [68, 117, 114, 118, 114, 97, 108, 122, 108, 105, 111, 113, 98, 114, 105], "b": "", "a": " is what a weaver wrote on a map of a harbour town beside a patient printing press in 1775."}, "b": {"w": [68, 105, 111, 110, 116, 114, 111, 120, 114, 111, 113, 110, 111, 117, 108], "b": "", "a": " is what a lighthouse keeper wrote on a map of a market town beside a woollen lantern in 1900."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-011');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-011-EXECUTED');
  tile.setAttribute('aria-label', 'Square 011: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-011';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
