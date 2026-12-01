(function () {
  var v = {"a": {"w": [75, 101, 110, 110, 117, 114, 120, 117, 110, 118, 114, 105, 111, 114], "b": "", "a": " is what a stonemason wrote on a map of a harbour town beside a velvet mill in 1843."}, "b": {"w": [84, 97, 110, 108, 97, 110, 114, 105, 114, 110, 105, 111, 114], "b": "", "a": " is what a bookbinder wrote on a map of the eastern marshes beside a narrow quarry in 1713."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-242');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-242-EXECUTED');
  tile.setAttribute('aria-label', 'Square 242: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-242';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
