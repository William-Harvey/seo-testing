(function () {
  var v = {"a": {"w": [68, 114, 117, 110, 98, 114, 111, 120, 122, 108, 105, 111, 122, 111, 117, 113], "b": "", "a": " is what a lighthouse keeper wrote on a map of a harbour town beside a hollow mill in 1869."}, "b": {"w": [90, 117, 114, 115, 111, 117, 113, 117, 111, 117, 112, 97, 116, 104], "b": "A lanky mill in a market town, built in 1813, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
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
