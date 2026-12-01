(function () {
  var v = {"a": {"w": [83, 111, 117, 116, 104, 103, 105, 111, 114, 118, 105, 120, 108, 101, 116, 104], "b": "Locals still call the stubborn harbour in the eastern marshes ", "a": ", a name first used by a cartographer in 1803."}, "b": {"w": [76, 111, 117, 116, 104, 110, 97, 122, 108, 97, 113, 113, 117, 111, 114], "b": "A crooked printing press in a mining town, built in 1724, took its name ", "a": " from a beekeeper."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-004');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-004-EXECUTED');
  tile.setAttribute('aria-label', 'Square 004: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-004';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
