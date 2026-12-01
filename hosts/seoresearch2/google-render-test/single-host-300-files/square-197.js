(function () {
  var word = String.fromCharCode(114,101,108,116,114,105,116,104,118,105,111,113,117,105,111);
  var before = "In 1925, a bookbinder from a mining town gave the silver harbour the name ", after = ".";
  var tile = document.getElementById('square-197');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-197-EXECUTED');
  tile.setAttribute('aria-label', 'Square 197: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-197';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
