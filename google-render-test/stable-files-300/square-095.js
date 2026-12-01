(function () {
  var v = {"a": {"w": [66, 105, 111, 108, 108, 105, 114, 98, 105, 111, 113, 98, 114, 111, 117, 120], "b": "", "a": " is what a ferry pilot wrote on a map of a northern valley beside a narrow mill in 1772."}, "b": {"w": [66, 114, 101, 114, 122, 108, 105, 111, 114, 98, 114, 105, 111, 114, 101], "b": "", "a": " is what a ferry pilot wrote on a map of a northern valley beside a lanky ferry in 1796."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-095');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-095-EXECUTED');
  tile.setAttribute('aria-label', 'Square 095: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-095';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
