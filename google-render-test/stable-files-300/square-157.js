(function () {
  var v = {"a": {"w": [66, 114, 111, 120, 100, 97, 101, 116, 114, 105, 111, 108, 107, 105, 111, 114], "b": "", "a": " is what a beekeeper wrote on a map of the old quarter beside a sunken observatory in 1919."}, "b": {"w": [88, 105, 111, 108, 105, 111, 113, 108, 97, 110, 102, 105, 110], "b": "Locals still call the faded lantern in the eastern marshes ", "a": ", a name first used by a beekeeper in 1722."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-157');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-157-EXECUTED');
  tile.setAttribute('aria-label', 'Square 157: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-157';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
