(function () {
  var word = String.fromCharCode(112,111,117,116,104,118,114,97,110,117,122,111,117);
  var before = "Locals still call the glassy lantern in the old quarter ", after = ", a name first used by a beekeeper in 1737.";
  var tile = document.getElementById('square-072');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-072-EXECUTED');
  tile.setAttribute('aria-label', 'Square 072: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-072';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
