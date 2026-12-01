(function () {
  var word = String.fromCharCode(118,114,111,110,97,101,120,122,108,111,116,97,101);
  var before = "An astronomer in the western moors spent 1879 rebuilding a hollow library now known as ", after = ".";
  var tile = document.getElementById('square-296');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-296-EXECUTED');
  tile.setAttribute('aria-label', 'Square 296: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-296';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
