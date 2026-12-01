(function () {
  var v = {"a": {"w": [84, 114, 111, 114, 98, 97, 101, 108, 100, 114, 111, 113, 107, 111, 116, 104], "b": "In 1757, a bookbinder from a mining town gave the sunken library the name ", "a": "."}, "b": {"w": [90, 117, 108, 100, 114, 105, 111, 108, 116, 114, 101, 120, 98, 111, 117, 114], "b": "", "a": " is what a stonemason wrote on a map of a northern valley beside a woollen glasshouse in 1750."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-125');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-125-EXECUTED');
  tile.setAttribute('aria-label', 'Square 125: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-125';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
