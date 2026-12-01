(function () {
  var v = {"a": {"w": [83, 101, 120, 107, 114, 117, 120, 100, 114, 101, 108, 100, 111, 114], "b": "The woollen lighthouse that a ferry pilot restored in a harbour town was renamed ", "a": " around 1882."}, "b": {"w": [75, 105, 111, 114, 120, 111, 117, 116, 111, 116, 104, 98, 97, 101, 114], "b": "A amber observatory in a market town, built in 1890, took its name ", "a": " from a bookbinder."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-236');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-236-EXECUTED');
  tile.setAttribute('aria-label', 'Square 236: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-236';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
