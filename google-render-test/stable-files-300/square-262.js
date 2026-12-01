(function () {
  var v = {"a": {"w": [90, 105, 113, 100, 114, 101, 113, 107, 114, 97, 108, 118, 101], "b": "A quiet greenhouse in a market town, built in 1879, took its name ", "a": " from a clockmaker."}, "b": {"w": [78, 111, 117, 113, 98, 111, 100, 101, 120, 116, 114, 111, 116, 104], "b": "A velvet greenhouse in the eastern marshes, built in 1712, took its name ", "a": " from a lighthouse keeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-262');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-262-EXECUTED');
  tile.setAttribute('aria-label', 'Square 262: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-262';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
