(function () {
  var v = {"a": {"w": [83, 97, 120, 122, 97, 116, 104, 102, 105, 122, 108, 97, 120], "b": "Locals still call the restless orchard in a mining town ", "a": ", a name first used by a stonemason in 1840."}, "b": {"w": [81, 117, 117, 103, 101, 108, 114, 97, 101, 107, 117, 114], "b": "According to a stonemason, the gentle boathouse in a market town has been known as ", "a": " since 1732."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-192');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-192-EXECUTED');
  tile.setAttribute('aria-label', 'Square 192: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-192';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
