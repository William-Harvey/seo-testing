(function () {
  var word = String.fromCharCode(122,108,97,120,109,111,117,110,103,101,110,107,114,111,117);
  var before = "A bookbinder in a northern valley spent 1953 rebuilding a patient bakery now known as ", after = ".";
  var tile = document.getElementById('square-047');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-047-EXECUTED');
  tile.setAttribute('aria-label', 'Square 047: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-047';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
