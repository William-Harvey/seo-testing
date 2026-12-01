(function () {
  var v = {"a": {"w": [88, 105, 116, 104, 116, 101, 108, 100, 114, 105, 108, 112, 105, 108], "b": "", "a": " is what a bookbinder wrote on a map of a harbour town beside a rusty pier in 1713."}, "b": {"w": [66, 117, 116, 104, 118, 105, 111, 110, 116, 114, 97, 113, 112, 108, 105], "b": "A hollow clock tower in a harbour town, built in 1921, took its name ", "a": " from a lighthouse keeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-269');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-269-EXECUTED');
  tile.setAttribute('aria-label', 'Square 269: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-269';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
