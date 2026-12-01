(function () {
  var v = {"a": {"w": [80, 108, 97, 114, 107, 114, 105, 116, 114, 97, 120, 118, 114, 111, 117, 110], "b": "A crooked harbour in an island off the coast, built in 1727, took its name ", "a": " from an astronomer."}, "b": {"w": [90, 108, 111, 117, 112, 108, 101, 110, 111, 109, 97, 110], "b": "In 1914, a stonemason from a market town gave the woollen workshop the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-029');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-029-EXECUTED');
  tile.setAttribute('aria-label', 'Square 029: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-029';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
