(function () {
  var v = {"a": {"w": [66, 114, 97, 101, 116, 97, 113, 107, 114, 111, 117, 114, 118, 105, 110], "b": "Locals still call the narrow mill in a market town ", "a": ", a name first used by a botanist in 1900."}, "b": {"w": [90, 117, 114, 110, 105, 111, 108, 118, 117, 100, 114, 117], "b": "Locals still call the gentle orchard in a mining town ", "a": ", a name first used by a botanist in 1858."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-159');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-159-EXECUTED');
  tile.setAttribute('aria-label', 'Square 159: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-159';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
