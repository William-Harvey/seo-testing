(function () {
  var word = String.fromCharCode(122,108,101,122,108,97,113,102,97,101,110,97,108);
  var before = "In 1880, a bookbinder from the old quarter gave the rusty lantern the name ", after = ".";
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
