(function () {
  var word = String.fromCharCode(122,108,117,108,115,97,107,114,97,116,111,117,116,104);
  var before = "A cartographer in the old quarter spent 1885 rebuilding a narrow chapel now known as ", after = ".";
  var tile = document.getElementById('square-174');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-174-EXECUTED');
  tile.setAttribute('aria-label', 'Square 174: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-174';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
