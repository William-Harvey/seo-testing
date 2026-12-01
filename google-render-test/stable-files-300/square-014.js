(function () {
  var v = {"a": {"w": [70, 97, 118, 114, 105, 110, 110, 117, 113, 120, 105, 116, 104], "b": "In 1838, a botanist from the eastern marshes gave the crooked printing press the name ", "a": "."}, "b": {"w": [86, 111, 117, 108, 112, 108, 111, 113, 109, 97, 101, 113, 103, 111, 117, 113], "b": "The lanky quarry that a beekeeper restored in an island off the coast was renamed ", "a": " around 1734."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-014');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-014-EXECUTED');
  tile.setAttribute('aria-label', 'Square 014: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-014';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
