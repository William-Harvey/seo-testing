(function () {
  var v = {"a": {"w": [82, 97, 108, 98, 97, 108, 98, 114, 105, 110, 118, 114, 105, 111, 113], "b": "The dusty canal that a stonemason restored in the eastern marshes was renamed ", "a": " around 1878."}, "b": {"w": [68, 114, 111, 117, 120, 112, 108, 105, 111, 116, 97, 101, 108, 100, 97, 101], "b": "", "a": " is what a weaver wrote on a map of the western moors beside a lanky ferry in 1835."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-278');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-278-EXECUTED');
  tile.setAttribute('aria-label', 'Square 278: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-278';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
