(function () {
  var word = String.fromCharCode(113,117,105,111,114,102,105,114,113,117,117,114,98,105,111,108);
  var before = "Locals still call the crooked workshop in the river delta ", after = ", a name first used by a botanist in 1856.";
  var tile = document.getElementById('square-054');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-054-EXECUTED');
  tile.setAttribute('aria-label', 'Square 054: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-054';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
