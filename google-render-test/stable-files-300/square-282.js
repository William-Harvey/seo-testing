(function () {
  var v = {"a": {"w": [70, 117, 108, 103, 101, 110, 115, 97, 114, 122, 108, 111, 117, 108], "b": "According to a stonemason, the glassy printing press in the river delta has been known as ", "a": " since 1773."}, "b": {"w": [88, 117, 110, 112, 108, 105, 111, 115, 105, 112, 117, 120], "b": "In 1891, a lighthouse keeper from an island off the coast gave the brittle bakery the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-282');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-282-EXECUTED');
  tile.setAttribute('aria-label', 'Square 282: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-282';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
