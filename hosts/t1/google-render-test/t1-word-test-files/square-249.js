(function () {
  var word = String.fromCharCode(100,114,105,114,122,108,101,108,120,97,101,108,98,111,117,110);
  var before = "A cartographer in a hill village spent 1954 rebuilding a crooked library now known as ", after = ".";
  var tile = document.getElementById('square-249');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-249-EXECUTED');
  tile.setAttribute('aria-label', 'Square 249: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-249';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
