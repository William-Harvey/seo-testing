(function () {
  var v = {"a": {"w": [86, 117, 113, 108, 97, 113, 112, 108, 101, 108, 122, 108, 117], "b": "", "a": " is what a weaver wrote on a map of the old quarter beside a sunken violin in 1756."}, "b": {"w": [75, 114, 117, 110, 120, 97, 113, 122, 105, 116, 104, 115, 97, 101], "b": "According to a botanist, the glassy greenhouse in a hill village has been known as ", "a": " since 1914."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-208');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-208-EXECUTED');
  tile.setAttribute('aria-label', 'Square 208: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-208';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
