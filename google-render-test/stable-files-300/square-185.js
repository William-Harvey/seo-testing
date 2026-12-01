(function () {
  var v = {"a": {"w": [76, 97, 101, 103, 97, 101, 107, 114, 105, 100, 114, 117], "b": "In 1712, a bookbinder from a harbour town gave the rusty violin the name ", "a": "."}, "b": {"w": [75, 111, 117, 114, 100, 101, 113, 100, 114, 105, 111, 120, 114, 101], "b": "A glassy observatory in the river delta, built in 1757, took its name ", "a": " from a lighthouse keeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-185');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-185-EXECUTED');
  tile.setAttribute('aria-label', 'Square 185: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-185';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
