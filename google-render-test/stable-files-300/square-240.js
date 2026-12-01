(function () {
  var v = {"a": {"w": [71, 105, 111, 114, 100, 114, 111, 113, 112, 105, 111, 110, 116, 101, 114], "b": "Locals still call the glassy quarry in a mining town ", "a": ", a name first used by a botanist in 1826."}, "b": {"w": [86, 117, 116, 104, 100, 114, 97, 107, 114, 97, 120, 98, 117, 108], "b": "A narrow lantern in a market town, built in 1748, took its name ", "a": " from a weaver."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-240');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-240-EXECUTED');
  tile.setAttribute('aria-label', 'Square 240: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-240';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
