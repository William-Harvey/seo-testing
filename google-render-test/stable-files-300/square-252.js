(function () {
  var v = {"a": {"w": [77, 111, 107, 117, 100, 101, 108, 118, 114, 111, 113], "b": "According to a beekeeper, the stubborn mill in the eastern marshes has been known as ", "a": " since 1964."}, "b": {"w": [88, 111, 117, 122, 111, 117, 102, 111, 117, 110, 113, 117, 105, 108], "b": "", "a": " is what a ferry pilot wrote on a map of a harbour town beside a silver canal in 1823."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-252');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-252-EXECUTED');
  tile.setAttribute('aria-label', 'Square 252: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-252';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
