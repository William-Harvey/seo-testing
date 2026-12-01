(function () {
  var v = {"a": {"w": [83, 97, 101, 120, 98, 105, 113, 122, 117, 116, 114, 97, 101, 120], "b": "In 1769, a weaver from the old quarter gave the rusty quarry the name ", "a": "."}, "b": {"w": [75, 105, 111, 120, 107, 114, 105, 108, 100, 97, 98, 105, 111], "b": "In 1770, a lighthouse keeper from a market town gave the copper bakery the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-299');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-299-EXECUTED');
  tile.setAttribute('aria-label', 'Square 299: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-299';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
