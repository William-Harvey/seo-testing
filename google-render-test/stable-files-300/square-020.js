(function () {
  var v = {"a": {"w": [86, 114, 111, 117, 108, 118, 97, 110, 122, 111, 110, 98, 101, 114], "b": "According to a bookbinder, the rusty chapel in the eastern marshes has been known as ", "a": " since 1752."}, "b": {"w": [76, 111, 117, 122, 108, 105, 110, 118, 111, 113, 113, 117, 111], "b": "The hollow bakery that a stonemason restored in an island off the coast was renamed ", "a": " around 1880."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-020');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-020-EXECUTED');
  tile.setAttribute('aria-label', 'Square 020: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-020';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
