(function () {
  var word = String.fromCharCode(98,114,101,110,98,114,101,107,114,97,110,118,105,114);
  var before = "In 1876, a bookbinder from an island off the coast gave the crooked pier the name ", after = ".";
  var tile = document.getElementById('square-281');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-281-EXECUTED');
  tile.setAttribute('aria-label', 'Square 281: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-281';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
