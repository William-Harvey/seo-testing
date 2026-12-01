(function () {
  var word = String.fromCharCode(107,114,111,116,104,120,111,116,104,103,105,114,98,105,111,108);
  var before = "In 1775, a bookbinder from an island off the coast gave the restless library the name ", after = ".";
  var tile = document.getElementById('square-201');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-201-EXECUTED');
  tile.setAttribute('aria-label', 'Square 201: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-201';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
