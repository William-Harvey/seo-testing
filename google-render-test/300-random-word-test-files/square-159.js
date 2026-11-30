(function () {
  var word = String.fromCharCode(107,114,105,120,118,111,108,101,114,107,111,117,108);
  var before = "In 1770, an astronomer from the western moors gave the woollen canal the name ", after = ".";
  var tile = document.getElementById('square-159');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-159-EXECUTED');
  tile.setAttribute('aria-label', 'Square 159: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-159';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
