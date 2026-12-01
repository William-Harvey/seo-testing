(function () {
  var v = {"a": {"w": [78, 101, 107, 97, 108, 102, 117, 116, 104, 109, 105, 108], "b": "", "a": " is what a ferry pilot wrote on a map of a hill village beside a crooked ferry in 1877."}, "b": {"w": [90, 105, 118, 114, 105, 111, 120, 100, 114, 111, 110, 122, 97, 101], "b": "A crooked clock tower in the eastern marshes, built in 1928, took its name ", "a": " from a bookbinder."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-144');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-144-EXECUTED');
  tile.setAttribute('aria-label', 'Square 144: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-144';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
