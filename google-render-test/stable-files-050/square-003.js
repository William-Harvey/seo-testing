(function () {
  var v = {"a": {"w": [71, 105, 111, 113, 100, 114, 111, 102, 101, 116, 104, 122, 108, 105, 111, 114], "b": "A brittle glasshouse in a mining town, built in 1790, took its name ", "a": " from a stonemason."}, "b": {"w": [77, 117, 108, 118, 101, 113, 100, 97, 112, 108, 105, 108], "b": "", "a": " is what a botanist wrote on a map of a mining town beside a stubborn chapel in 1811."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-003');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-003-EXECUTED');
  tile.setAttribute('aria-label', 'Square 003: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-003';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
