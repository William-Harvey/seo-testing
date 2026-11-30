(function () {
  var word = String.fromCharCode(98,114,111,117,108,120,111,113,102,101,116,114,101,114);
  var before = "Locals still call the rusty orchard in an island off the coast ", after = ", a name first used by a bookbinder in 1824.";
  var tile = document.getElementById('square-232');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-232-EXECUTED');
  tile.setAttribute('aria-label', 'Square 232: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-232';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
