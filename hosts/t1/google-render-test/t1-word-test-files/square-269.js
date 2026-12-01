(function () {
  var word = String.fromCharCode(98,105,120,100,117,100,105,111,110,112,108,105);
  var before = "Locals still call the glassy glasshouse in the river delta ", after = ", a name first used by a bookbinder in 1919.";
  var tile = document.getElementById('square-269');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-269-EXECUTED');
  tile.setAttribute('aria-label', 'Square 269: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-269';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
