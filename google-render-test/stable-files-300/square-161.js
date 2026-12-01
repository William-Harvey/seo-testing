(function () {
  var v = {"a": {"w": [75, 97, 120, 107, 97, 110, 100, 101, 120, 98, 97, 101, 114], "b": "The copper lantern that an astronomer restored in an island off the coast was renamed ", "a": " around 1826."}, "b": {"w": [81, 117, 97, 120, 103, 97, 101, 122, 108, 105, 114, 122, 108, 105, 111, 120], "b": "", "a": " is what a clockmaker wrote on a map of a market town beside a restless violin in 1863."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-161');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-161-EXECUTED');
  tile.setAttribute('aria-label', 'Square 161: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-161';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
