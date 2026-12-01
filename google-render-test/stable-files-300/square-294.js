(function () {
  var v = {"a": {"w": [86, 117, 110, 110, 97, 101, 110, 100, 111, 117, 110, 115, 111, 116, 104], "b": "In 1953, a beekeeper from the old quarter gave the woollen bakery the name ", "a": "."}, "b": {"w": [71, 101, 114, 98, 114, 101, 120, 112, 105, 113, 98, 114, 111, 117, 116, 104], "b": "A restless ferry in the eastern marshes, built in 1750, took its name ", "a": " from a clockmaker."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-294');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-294-EXECUTED');
  tile.setAttribute('aria-label', 'Square 294: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-294';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
