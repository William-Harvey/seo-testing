(function () {
  var word = String.fromCharCode(107,105,111,108,118,114,111,117,110,114,111,117,112,105,111);
  var before = "In 1797, a stonemason from the western moors gave the faded boathouse the name ", after = ".";
  var tile = document.getElementById('square-192');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-192-EXECUTED');
  tile.setAttribute('aria-label', 'Square 192: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-192';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
