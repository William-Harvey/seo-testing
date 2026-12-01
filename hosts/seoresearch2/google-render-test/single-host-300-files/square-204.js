(function () {
  var word = String.fromCharCode(116,114,105,110,117,116,104,103,105,109,111,117,113);
  var before = "In 1744, a ferry pilot from a hill village gave the velvet observatory the name ", after = ".";
  var tile = document.getElementById('square-204');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-204-EXECUTED');
  tile.setAttribute('aria-label', 'Square 204: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-204';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
