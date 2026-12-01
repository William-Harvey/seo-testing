(function () {
  var word = String.fromCharCode(122,108,111,103,111,110,107,114,105,111,110,122,108,105,113);
  var before = "In 1939, a ferry pilot from the western moors gave the sunken bakery the name ", after = ".";
  var tile = document.getElementById('square-091');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-091-EXECUTED');
  tile.setAttribute('aria-label', 'Square 091: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-091';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
