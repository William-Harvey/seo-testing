(function () {
  var v = {"a": {"w": [66, 101, 108, 107, 97, 120, 100, 117, 113, 110, 111, 116, 104], "b": "A rusty canal in the river delta, built in 1860, took its name ", "a": " from a stonemason."}, "b": {"w": [77, 117, 110, 100, 105, 116, 104, 103, 111, 113, 116, 97, 101], "b": "Locals still call the crooked glasshouse in a hill village ", "a": ", a name first used by a clockmaker in 1819."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-270');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-270-EXECUTED');
  tile.setAttribute('aria-label', 'Square 270: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-270';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
