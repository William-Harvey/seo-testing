(function () {
  var v = {"a": {"w": [82, 105, 110, 109, 111, 117, 98, 97, 118, 114, 101, 113], "b": "A hollow greenhouse in a harbour town, built in 1815, took its name ", "a": " from a cartographer."}, "b": {"w": [82, 101, 110, 105, 111, 120, 98, 101, 110, 115, 105, 120], "b": "Locals still call the velvet boathouse in the eastern marshes ", "a": ", a name first used by a ferry pilot in 1751."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-054');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-054-EXECUTED');
  tile.setAttribute('aria-label', 'Square 054: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-054';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
