(function () {
  var v = {"a": {"w": [66, 111, 117, 120, 102, 105, 120, 118, 114, 111, 117, 100, 105, 111, 120], "b": "Locals still call the restless pier in the eastern marshes ", "a": ", a name first used by a stonemason in 1718."}, "b": {"w": [84, 105, 112, 108, 97, 101, 120, 102, 101, 110, 97, 113], "b": "", "a": " is what a weaver wrote on a map of a market town beside a crooked library in 1764."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-069');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-069-EXECUTED');
  tile.setAttribute('aria-label', 'Square 069: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-069';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
