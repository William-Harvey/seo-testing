(function () {
  var v = {"a": {"w": [84, 97, 101, 114, 118, 114, 111, 107, 111, 114, 102, 117, 114], "b": "Locals still call the silver mill in a mining town ", "a": ", a name first used by a botanist in 1944."}, "b": {"w": [80, 97, 122, 105, 111, 112, 108, 97, 113, 115, 111, 117, 108], "b": "A woollen boathouse in the old quarter, built in 1764, took its name ", "a": " from an astronomer."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-173');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-173-EXECUTED');
  tile.setAttribute('aria-label', 'Square 173: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-173';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
