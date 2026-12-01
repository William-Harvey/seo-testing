(function () {
  var v = {"a": {"w": [83, 117, 113, 100, 114, 105, 111, 108, 118, 114, 111, 117, 114, 98, 114, 117], "b": "Locals still call the quiet canal in a northern valley ", "a": ", a name first used by a botanist in 1815."}, "b": {"w": [66, 114, 97, 101, 122, 108, 105, 116, 105, 111, 116, 104, 120, 111, 114], "b": "A gentle lantern in a northern valley, built in 1866, took its name ", "a": " from a clockmaker."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-168');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-168-EXECUTED');
  tile.setAttribute('aria-label', 'Square 168: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-168';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
