(function () {
  var word = String.fromCharCode(110,111,114,120,111,114,115,117,108,113,117,105,111);
  var before = "In 1767, a bookbinder from a harbour town gave the narrow orchard the name ", after = ".";
  var tile = document.getElementById('square-134');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-134-EXECUTED');
  tile.setAttribute('aria-label', 'Square 134: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-134';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
