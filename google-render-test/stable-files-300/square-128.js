(function () {
  var v = {"a": {"w": [84, 97, 101, 114, 112, 108, 117, 108, 113, 117, 111, 113, 109, 117], "b": "In 1748, a ferry pilot from the river delta gave the velvet greenhouse the name ", "a": "."}, "b": {"w": [90, 105, 116, 104, 107, 111, 117, 113, 102, 111, 110, 118, 114, 105, 111, 114], "b": "A faded violin in an island off the coast, built in 1937, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-128');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-128-EXECUTED');
  tile.setAttribute('aria-label', 'Square 128: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-128';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
