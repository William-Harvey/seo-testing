(function () {
  var word = String.fromCharCode(122,108,101,118,105,111,108,110,105,113,100,114,105,108);
  var before = "A cartographer in the western moors spent 1945 rebuilding a quiet canal now known as ", after = ".";
  var tile = document.getElementById('square-150');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-150-EXECUTED');
  tile.setAttribute('aria-label', 'Square 150: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-150';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
