(function () {
  var word = String.fromCharCode(103,105,118,114,117,122,108,117,107,114,97,101,114);
  var before = "Locals still call the rusty workshop in the old quarter ", after = ", a name first used by a botanist in 1787.";
  var tile = document.getElementById('square-251');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-251-EXECUTED');
  tile.setAttribute('aria-label', 'Square 251: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-251';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
