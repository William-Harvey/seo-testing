(function () {
  var v = {"a": {"w": [81, 117, 105, 122, 117, 120, 109, 97, 101, 116, 104, 116, 114, 97, 101], "b": "A stubborn bakery in the old quarter, built in 1966, took its name ", "a": " from a clockmaker."}, "b": {"w": [76, 105, 113, 98, 114, 105, 111, 116, 104, 120, 111, 110, 116, 105], "b": "The woollen printing press that a stonemason restored in the river delta was renamed ", "a": " around 1810."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-133');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-133-EXECUTED');
  tile.setAttribute('aria-label', 'Square 133: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-133';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
