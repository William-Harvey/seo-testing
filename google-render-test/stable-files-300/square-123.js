(function () {
  var v = {"a": {"w": [68, 97, 101, 115, 97, 114, 110, 111, 117, 113, 117, 105, 116, 104], "b": "According to a beekeeper, the patient workshop in the eastern marshes has been known as ", "a": " since 1739."}, "b": {"w": [66, 105, 120, 113, 117, 97, 114, 122, 108, 101, 114, 98, 101, 116, 104], "b": "", "a": " is what a botanist wrote on a map of a market town beside a copper workshop in 1867."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-123');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-123-EXECUTED');
  tile.setAttribute('aria-label', 'Square 123: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-123';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
