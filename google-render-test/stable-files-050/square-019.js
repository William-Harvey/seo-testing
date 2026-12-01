(function () {
  var v = {"a": {"w": [80, 105, 118, 97, 101, 113, 100, 111, 114, 114, 111], "b": "According to a cartographer, the faded pier in a hill village has been known as ", "a": " since 1873."}, "b": {"w": [78, 111, 112, 111, 112, 97, 101, 107, 114, 105, 111, 110], "b": "", "a": " is what a stonemason wrote on a map of the western moors beside a woollen lighthouse in 1726."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-019');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-019-EXECUTED');
  tile.setAttribute('aria-label', 'Square 019: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-019';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
