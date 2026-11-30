(function () {
  var word = String.fromCharCode(122,108,105,111,116,114,97,110,108,97,101,116,104,100,117);
  var before = "An astronomer in a mining town spent 1962 rebuilding a dusty pier now known as ", after = ".";
  var tile = document.getElementById('square-029');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-029-EXECUTED');
  tile.setAttribute('aria-label', 'Square 029: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-029';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
