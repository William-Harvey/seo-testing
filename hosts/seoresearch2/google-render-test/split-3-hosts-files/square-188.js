(function () {
  var word = String.fromCharCode(103,97,101,107,114,111,116,104,98,114,105,111,110,97,110);
  var before = "A lighthouse keeper in a northern valley spent 1749 rebuilding a woollen chapel now known as ", after = ".";
  var tile = document.getElementById('square-188');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-188-EXECUTED');
  tile.setAttribute('aria-label', 'Square 188: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-188';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
