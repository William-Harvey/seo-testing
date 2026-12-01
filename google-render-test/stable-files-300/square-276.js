(function () {
  var v = {"a": {"w": [86, 105, 115, 111, 117, 114, 117, 113, 102, 111, 117, 108], "b": "In 1719, a cartographer from the eastern marshes gave the gentle canal the name ", "a": "."}, "b": {"w": [68, 114, 97, 113, 118, 114, 111, 117, 114, 111, 107, 97, 113], "b": "According to a ferry pilot, the woollen harbour in an island off the coast has been known as ", "a": " since 1728."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-276');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-276-EXECUTED');
  tile.setAttribute('aria-label', 'Square 276: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-276';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
