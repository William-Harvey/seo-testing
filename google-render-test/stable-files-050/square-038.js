(function () {
  var v = {"a": {"w": [88, 101, 108, 103, 97, 101, 110, 97, 101, 108, 116, 97, 101], "b": "According to a botanist, the hollow orchard in a mining town has been known as ", "a": " since 1867."}, "b": {"w": [77, 117, 122, 108, 101, 114, 120, 111, 117, 114, 118, 114, 101], "b": "The silver library that a clockmaker restored in a northern valley was renamed ", "a": " around 1852."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-038');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-038-EXECUTED');
  tile.setAttribute('aria-label', 'Square 038: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-038';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
