(function () {
  var v = {"a": {"w": [68, 105, 114, 103, 105, 120, 116, 114, 97, 101, 113, 112, 108, 97, 101, 110], "b": "", "a": " is what a botanist wrote on a map of the western moors beside a lanky mill in 1934."}, "b": {"w": [68, 114, 105, 114, 112, 101, 108, 116, 114, 105, 111, 113, 98, 114, 117, 114], "b": "The hollow ferry that a weaver restored in the eastern marshes was renamed ", "a": " around 1786."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-011');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-011-EXECUTED');
  tile.setAttribute('aria-label', 'Square 011: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-011';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
