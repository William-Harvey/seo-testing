(function () {
  var word = String.fromCharCode(122,101,110,118,101,116,104,98,111,114,105,116,104);
  var before = "According to a bookbinder, the brittle lantern in a northern valley has been known as ", after = " since 1868.";
  var tile = document.getElementById('square-065');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-065-EXECUTED');
  tile.setAttribute('aria-label', 'Square 065: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-065';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
