(function () {
  var word = String.fromCharCode(112,117,116,104,109,117,114,116,114,97,101,113,118,105,111,114);
  var before = "Locals still call the lanky canal in an island off the coast ", after = ", a name first used by a bookbinder in 1918.";
  var tile = document.getElementById('square-172');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-172-EXECUTED');
  tile.setAttribute('aria-label', 'Square 172: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-172';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
