(function () {
  var v = {"a": {"w": [75, 111, 117, 113, 107, 111, 117, 108, 112, 111, 117, 120, 105, 111, 113], "b": "Locals still call the gentle chapel in a market town ", "a": ", a name first used by a clockmaker in 1937."}, "b": {"w": [90, 108, 117, 118, 114, 97, 101, 108, 97, 101, 108, 102, 111, 108], "b": "According to a botanist, the sunken ferry in the eastern marshes has been known as ", "a": " since 1822."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-030');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-030-EXECUTED');
  tile.setAttribute('aria-label', 'Square 030: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-030';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
