(function () {
  var v = {"a": {"w": [86, 114, 111, 117, 108, 115, 97, 101, 114, 108, 111, 117, 113, 117, 111, 113], "b": "In 1731, a lighthouse keeper from a market town gave the sunken lighthouse the name ", "a": "."}, "b": {"w": [90, 108, 117, 110, 103, 105, 111, 113, 117, 111, 120, 122, 108, 97, 101, 113], "b": "", "a": " is what an astronomer wrote on a map of the old quarter beside a faded canal in 1822."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-060');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-060-EXECUTED');
  tile.setAttribute('aria-label', 'Square 060: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-060';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
