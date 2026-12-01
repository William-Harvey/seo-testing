(function () {
  var word = String.fromCharCode(107,114,101,122,108,111,117,114,107,105,116,104,115,111,117,113);
  var before = "Locals still call the lanky lantern in an island off the coast ", after = ", a name first used by a beekeeper in 1826.";
  var tile = document.getElementById('square-294');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-294-EXECUTED');
  tile.setAttribute('aria-label', 'Square 294: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-294';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
