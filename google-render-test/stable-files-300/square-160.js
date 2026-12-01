(function () {
  var v = {"a": {"w": [75, 114, 97, 101, 108, 115, 117, 114, 116, 117, 116, 104, 122, 108, 111], "b": "The woollen canal that a ferry pilot restored in the western moors was renamed ", "a": " around 1735."}, "b": {"w": [75, 105, 111, 108, 102, 97, 113, 117, 97, 108, 116, 114, 111, 117, 116, 104], "b": "A silver observatory in the western moors, built in 1742, took its name ", "a": " from an astronomer."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-160');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-160-EXECUTED');
  tile.setAttribute('aria-label', 'Square 160: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-160';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
