(function () {
  var word = String.fromCharCode(118,114,105,111,120,109,117,108,103,97,116,104,115,117);
  var before = "Locals still call the restless boathouse in a hill village ", after = ", a name first used by a stonemason in 1967.";
  var tile = document.getElementById('square-028');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-028-EXECUTED');
  tile.setAttribute('aria-label', 'Square 028: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-028';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
