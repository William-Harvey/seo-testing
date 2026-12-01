(function () {
  var word = String.fromCharCode(122,111,116,104,116,114,101,116,105,120,116,114,105,111,110);
  var before = "In 1953, an astronomer from a hill village gave the crooked ferry the name ", after = ".";
  var tile = document.getElementById('square-206');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-206-EXECUTED');
  tile.setAttribute('aria-label', 'Square 206: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-206';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
