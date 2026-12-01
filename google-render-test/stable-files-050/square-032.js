(function () {
  var v = {"a": {"w": [70, 111, 117, 114, 112, 101, 120, 111, 117, 108, 122, 108, 101], "b": "The restless orchard that a ferry pilot restored in a market town was renamed ", "a": " around 1737."}, "b": {"w": [70, 97, 100, 105, 108, 113, 117, 97, 101, 113, 107, 114, 111, 117, 120], "b": "In 1865, a stonemason from the river delta gave the patient pier the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-032');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-032-EXECUTED');
  tile.setAttribute('aria-label', 'Square 032: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-032';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
