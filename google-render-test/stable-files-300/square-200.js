(function () {
  var v = {"a": {"w": [75, 97, 118, 111, 117, 108, 100, 114, 97, 101, 114, 109, 101, 114], "b": "Locals still call the amber lantern in the eastern marshes ", "a": ", a name first used by a cartographer in 1833."}, "b": {"w": [80, 108, 105, 120, 102, 97, 113, 102, 97, 120, 118, 114, 101], "b": "A glassy violin in a hill village, built in 1801, took its name ", "a": " from a weaver."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-200');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-200-EXECUTED');
  tile.setAttribute('aria-label', 'Square 200: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-200';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
