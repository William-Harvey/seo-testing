(function () {
  var word = String.fromCharCode(116,105,111,110,109,105,111,108,107,105,111,110,122,101);
  var before = "Locals still call the faded library in an island off the coast ", after = ", a name first used by a bookbinder in 1790.";
  var tile = document.getElementById('square-090');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-090-EXECUTED');
  tile.setAttribute('aria-label', 'Square 090: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-090';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
