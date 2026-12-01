(function () {
  var v = {"a": {"w": [80, 108, 97, 116, 111, 117, 110, 111, 117, 114, 109, 101, 110], "b": "The lanky observatory that a bookbinder restored in a harbour town was renamed ", "a": " around 1807."}, "b": {"w": [70, 111, 113, 112, 108, 111, 108, 108, 105, 111, 110, 110, 97, 101, 120], "b": "A woollen ferry in an island off the coast, built in 1873, took its name ", "a": " from an astronomer."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-110');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-110-EXECUTED');
  tile.setAttribute('aria-label', 'Square 110: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-110';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
