(function () {
  var v = {"a": {"w": [71, 105, 111, 120, 118, 111, 116, 104, 114, 105, 111, 110, 98, 105, 111], "b": "", "a": " is what a lighthouse keeper wrote on a map of the river delta beside a woollen bakery in 1816."}, "b": {"w": [80, 97, 101, 114, 114, 117, 108, 112, 97, 118, 111, 117, 116, 104], "b": "According to a botanist, the amber library in a hill village has been known as ", "a": " since 1774."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-029');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-029-EXECUTED');
  tile.setAttribute('aria-label', 'Square 029: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-029';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
