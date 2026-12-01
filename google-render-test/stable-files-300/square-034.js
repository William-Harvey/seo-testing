(function () {
  var v = {"a": {"w": [75, 114, 101, 114, 103, 111, 113, 118, 114, 105, 116, 104, 109, 111, 113], "b": "A narrow canal in the eastern marshes, built in 1864, took its name ", "a": " from a botanist."}, "b": {"w": [83, 101, 110, 118, 114, 97, 108, 116, 114, 105, 111, 120, 103, 97, 101, 120], "b": "In 1857, an astronomer from a harbour town gave the patient harbour the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-034');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-034-EXECUTED');
  tile.setAttribute('aria-label', 'Square 034: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-034';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
