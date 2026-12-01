(function () {
  var v = {"a": {"w": [78, 117, 113, 117, 117, 110, 100, 114, 97, 101, 116, 104, 120, 111, 110], "b": "According to a stonemason, the brittle library in a harbour town has been known as ", "a": " since 1795."}, "b": {"w": [70, 101, 122, 108, 105, 111, 110, 103, 105, 111, 116, 104, 107, 114, 97], "b": "Locals still call the rusty printing press in the old quarter ", "a": ", a name first used by a lighthouse keeper in 1776."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-188');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-188-EXECUTED');
  tile.setAttribute('aria-label', 'Square 188: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-188';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
