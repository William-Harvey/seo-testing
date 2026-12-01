(function () {
  var word = String.fromCharCode(115,97,110,116,114,117,116,104,102,111,116,104,100,114,105,108);
  var before = "A weaver in a harbour town spent 1784 rebuilding a quiet canal now known as ", after = ".";
  var tile = document.getElementById('square-298');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-298-EXECUTED');
  tile.setAttribute('aria-label', 'Square 298: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-298';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
