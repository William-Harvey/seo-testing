(function () {
  var v = {"a": {"w": [66, 117, 112, 108, 117, 116, 104, 122, 97, 113, 107, 105, 111, 114], "b": "According to a clockmaker, the restless chapel in the old quarter has been known as ", "a": " since 1874."}, "b": {"w": [88, 111, 117, 113, 100, 114, 97, 101, 120, 102, 105, 111, 110, 108, 117, 120], "b": "The sunken lighthouse that a lighthouse keeper restored in the river delta was renamed ", "a": " around 1858."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-244');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-244-EXECUTED');
  tile.setAttribute('aria-label', 'Square 244: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-244';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
