(function () {
  var v = {"a": {"w": [83, 105, 113, 112, 108, 97, 101, 116, 104, 122, 111, 114, 122, 111, 117], "b": "According to a lighthouse keeper, the dusty library in a hill village has been known as ", "a": " since 1859."}, "b": {"w": [71, 97, 101, 113, 116, 105, 111, 109, 111, 114, 107, 114, 117, 108], "b": "", "a": " is what a clockmaker wrote on a map of the old quarter beside a silver pier in 1774."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-293');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-293-EXECUTED');
  tile.setAttribute('aria-label', 'Square 293: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-293';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
