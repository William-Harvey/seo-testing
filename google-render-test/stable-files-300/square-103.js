(function () {
  var v = {"a": {"w": [90, 111, 117, 116, 104, 107, 114, 105, 111, 110, 113, 117, 117, 114, 117, 120], "b": "Locals still call the sunken observatory in a harbour town ", "a": ", a name first used by a stonemason in 1772."}, "b": {"w": [90, 108, 105, 120, 116, 111, 113, 100, 111, 110, 116, 105, 108], "b": "The glassy ferry that a weaver restored in an island off the coast was renamed ", "a": " around 1939."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-103');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-103-EXECUTED');
  tile.setAttribute('aria-label', 'Square 103: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-103';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
