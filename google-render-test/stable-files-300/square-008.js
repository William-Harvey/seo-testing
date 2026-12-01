(function () {
  var v = {"a": {"w": [81, 117, 97, 110, 100, 114, 105, 110, 112, 111, 117, 108, 113, 117, 101], "b": "The gentle boathouse that a stonemason restored in an island off the coast was renamed ", "a": " around 1841."}, "b": {"w": [75, 105, 111, 116, 114, 101, 110, 122, 108, 117, 116, 101, 113], "b": "A amber harbour in an island off the coast, built in 1913, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-008');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-008-EXECUTED');
  tile.setAttribute('aria-label', 'Square 008: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-008';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
