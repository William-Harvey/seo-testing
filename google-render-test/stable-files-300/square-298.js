(function () {
  var v = {"a": {"w": [71, 105, 108, 108, 111, 117, 110, 98, 97, 101, 120, 118, 111, 117], "b": "According to a lighthouse keeper, the crooked harbour in the eastern marshes has been known as ", "a": " since 1838."}, "b": {"w": [68, 114, 97, 101, 113, 122, 108, 111, 117, 114, 122, 111, 120, 120, 105, 108], "b": "Locals still call the sunken library in the old quarter ", "a": ", a name first used by a botanist in 1771."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-298');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-298-EXECUTED');
  tile.setAttribute('aria-label', 'Square 298: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-298';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
