(function () {
  var word = String.fromCharCode(109,105,108,109,117,113,103,117,116,104,122,108,105,111);
  var before = "Locals still call the glassy library in an island off the coast ", after = ", a name first used by a cartographer in 1881.";
  var tile = document.getElementById('square-221');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-221-EXECUTED');
  tile.setAttribute('aria-label', 'Square 221: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-221';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
