(function () {
  var v = {"a": {"w": [83, 97, 110, 102, 117, 114, 112, 111, 120, 113, 117, 117, 113], "b": "According to a beekeeper, the narrow violin in a hill village has been known as ", "a": " since 1730."}, "b": {"w": [66, 114, 117, 120, 118, 114, 97, 113, 109, 105, 100, 105], "b": "The rusty pier that a bookbinder restored in an island off the coast was renamed ", "a": " around 1755."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-109');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-109-EXECUTED');
  tile.setAttribute('aria-label', 'Square 109: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-109';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
