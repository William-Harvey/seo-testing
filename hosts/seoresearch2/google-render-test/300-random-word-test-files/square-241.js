(function () {
  var word = String.fromCharCode(122,97,101,116,104,120,105,108,103,105,111,108,98,105,111,120);
  var before = "Locals still call the restless mill in the western moors ", after = ", a name first used by a bookbinder in 1715.";
  var tile = document.getElementById('square-241');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-241-EXECUTED');
  tile.setAttribute('aria-label', 'Square 241: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-241';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
