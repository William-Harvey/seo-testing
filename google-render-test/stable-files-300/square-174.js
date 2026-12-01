(function () {
  var v = {"a": {"w": [84, 114, 97, 101, 116, 104, 118, 114, 101, 108, 107, 114, 117, 115, 97, 101], "b": "The restless glasshouse that a clockmaker restored in the eastern marshes was renamed ", "a": " around 1778."}, "b": {"w": [86, 101, 116, 104, 114, 111, 117, 113, 103, 105, 120, 115, 111], "b": "", "a": " is what a bookbinder wrote on a map of a market town beside a dusty lighthouse in 1743."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-174');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-174-EXECUTED');
  tile.setAttribute('aria-label', 'Square 174: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-174';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
