(function () {
  var v = {"a": {"w": [75, 101, 114, 115, 117, 110, 110, 105, 111, 114, 103, 101, 108], "b": "In 1856, a botanist from the western moors gave the faded ferry the name ", "a": "."}, "b": {"w": [80, 108, 101, 110, 117, 120, 109, 105, 114, 110, 101], "b": "The gentle ferry that a cartographer restored in the eastern marshes was renamed ", "a": " around 1897."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-193');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-193-EXECUTED');
  tile.setAttribute('aria-label', 'Square 193: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-193';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
