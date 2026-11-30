(function () {
  var word = String.fromCharCode(98,114,97,110,107,111,117,103,105,120,115,111,117,110);
  var before = "A weaver in a hill village spent 1895 rebuilding a dusty greenhouse now known as ", after = ".";
  var tile = document.getElementById('square-084');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-084-EXECUTED');
  tile.setAttribute('aria-label', 'Square 084: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-084';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
