(function () {
  var word = String.fromCharCode(98,114,97,101,114,110,111,117,120,116,114,111,114,113,117,97);
  var before = "Locals still call the silver chapel in an island off the coast ", after = ", a name first used by a bookbinder in 1724.";
  var tile = document.getElementById('square-003');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-003-EXECUTED');
  tile.setAttribute('aria-label', 'Square 003: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-003';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
