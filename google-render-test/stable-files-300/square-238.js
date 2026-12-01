(function () {
  var v = {"a": {"w": [75, 114, 111, 117, 108, 120, 97, 101, 114, 117, 116, 104, 116, 114, 111, 108], "b": "In 1726, a ferry pilot from an island off the coast gave the brittle lantern the name ", "a": "."}, "b": {"w": [80, 108, 97, 101, 114, 112, 105, 116, 104, 115, 105, 113, 112, 108, 101, 113], "b": "The stubborn clock tower that a weaver restored in a northern valley was renamed ", "a": " around 1899."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-238');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-238-EXECUTED');
  tile.setAttribute('aria-label', 'Square 238: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-238';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
