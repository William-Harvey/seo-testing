(function () {
  var v = {"a": {"w": [76, 101, 109, 97, 101, 110, 115, 111, 117, 110, 98, 114, 117, 114], "b": "According to a lighthouse keeper, the amber clock tower in a hill village has been known as ", "a": " since 1869."}, "b": {"w": [84, 97, 101, 110, 98, 101, 120, 116, 114, 97, 110, 122, 108, 111, 117, 113], "b": "The stubborn mill that an astronomer restored in the eastern marshes was renamed ", "a": " around 1770."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-295');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-295-EXECUTED');
  tile.setAttribute('aria-label', 'Square 295: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-295';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
