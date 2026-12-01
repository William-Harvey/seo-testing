(function () {
  var v = {"a": {"w": [90, 108, 105, 100, 111, 113, 114, 111, 117, 108, 112, 97, 108], "b": "A hollow observatory in the eastern marshes, built in 1715, took its name ", "a": " from a cartographer."}, "b": {"w": [81, 117, 105, 108, 116, 101, 110, 98, 114, 97, 101, 120, 98, 114, 111, 117], "b": "Locals still call the stubborn boathouse in a harbour town ", "a": ", a name first used by a clockmaker in 1805."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-052');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-052-EXECUTED');
  tile.setAttribute('aria-label', 'Square 052: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-052';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
