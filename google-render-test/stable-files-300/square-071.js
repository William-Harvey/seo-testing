(function () {
  var v = {"a": {"w": [81, 117, 105, 102, 101, 116, 104, 112, 108, 111, 117, 108, 103, 111, 113], "b": "A silver ferry in a hill village, built in 1819, took its name ", "a": " from a botanist."}, "b": {"w": [68, 101, 108, 107, 114, 105, 110, 112, 108, 105, 108, 102, 105, 114], "b": "A restless harbour in a mining town, built in 1823, took its name ", "a": " from a clockmaker."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-071');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-071-EXECUTED');
  tile.setAttribute('aria-label', 'Square 071: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-071';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
