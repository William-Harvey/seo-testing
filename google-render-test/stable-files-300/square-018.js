(function () {
  var v = {"a": {"w": [70, 111, 120, 108, 105, 120, 116, 114, 117, 116, 104, 122, 108, 111, 114], "b": "A velvet lighthouse in a mining town, built in 1806, took its name ", "a": " from an astronomer."}, "b": {"w": [66, 111, 113, 103, 101, 113, 122, 108, 111, 117, 120, 97, 101, 120], "b": "According to a botanist, the restless printing press in a hill village has been known as ", "a": " since 1720."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-018');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-018-EXECUTED');
  tile.setAttribute('aria-label', 'Square 018: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-018';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
