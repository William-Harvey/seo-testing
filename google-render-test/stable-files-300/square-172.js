(function () {
  var v = {"a": {"w": [90, 108, 111, 117, 116, 104, 108, 97, 110, 98, 105, 103, 97, 101, 116, 104], "b": "The faded lighthouse that a botanist restored in a northern valley was renamed ", "a": " around 1850."}, "b": {"w": [82, 97, 108, 108, 97, 101, 120, 100, 111, 108, 105, 111, 110], "b": "Locals still call the sunken bakery in the western moors ", "a": ", a name first used by a botanist in 1789."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-172');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-172-EXECUTED');
  tile.setAttribute('aria-label', 'Square 172: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-172';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
