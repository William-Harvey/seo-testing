(function () {
  var word = String.fromCharCode(120,111,114,103,117,114,103,117,116,104,118,105,113);
  var before = "Locals still call the glassy boathouse in the old quarter ", after = ", a name first used by a botanist in 1749.";
  var tile = document.getElementById('square-130');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-130-EXECUTED');
  tile.setAttribute('aria-label', 'Square 130: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-130';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
