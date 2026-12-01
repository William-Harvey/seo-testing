(function () {
  var v = {"a": {"w": [86, 114, 117, 107, 114, 101, 114, 120, 105, 116, 104, 102, 111, 116, 104], "b": "According to a lighthouse keeper, the brittle printing press in a market town has been known as ", "a": " since 1830."}, "b": {"w": [90, 105, 111, 120, 122, 108, 97, 108, 97, 101, 120, 101, 120], "b": "A brittle printing press in the eastern marshes, built in 1742, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-183');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-183-EXECUTED');
  tile.setAttribute('aria-label', 'Square 183: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-183';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
