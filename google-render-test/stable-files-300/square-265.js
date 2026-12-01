(function () {
  var v = {"a": {"w": [75, 114, 105, 108, 122, 108, 105, 111, 108, 122, 101, 114, 105], "b": "According to a stonemason, the hollow workshop in an island off the coast has been known as ", "a": " since 1911."}, "b": {"w": [83, 111, 110, 112, 111, 113, 117, 111, 107, 105, 111, 113], "b": "Locals still call the narrow pier in a market town ", "a": ", a name first used by an astronomer in 1925."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-265');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-265-EXECUTED');
  tile.setAttribute('aria-label', 'Square 265: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-265';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
