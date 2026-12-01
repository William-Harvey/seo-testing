(function () {
  var word = String.fromCharCode(108,111,110,107,114,97,116,114,105,112,97,116,104);
  var before = "Locals still call the faded bakery in the eastern marshes ", after = ", a name first used by a beekeeper in 1928.";
  var tile = document.getElementById('square-133');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-133-EXECUTED');
  tile.setAttribute('aria-label', 'Square 133: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-133';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
