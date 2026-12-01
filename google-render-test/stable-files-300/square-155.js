(function () {
  var v = {"a": {"w": [80, 105, 114, 116, 114, 97, 101, 116, 104, 102, 111, 98, 111], "b": "A quiet chapel in a mining town, built in 1714, took its name ", "a": " from an astronomer."}, "b": {"w": [68, 97, 101, 108, 118, 114, 117, 116, 104, 100, 114, 117, 98, 114, 111, 114], "b": "In 1921, an astronomer from the old quarter gave the stubborn lighthouse the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-155');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-155-EXECUTED');
  tile.setAttribute('aria-label', 'Square 155: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-155';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
