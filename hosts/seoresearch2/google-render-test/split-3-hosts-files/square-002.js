(function () {
  var word = String.fromCharCode(113,117,111,120,107,105,111,109,111,117,114,98,101);
  var before = "A cartographer in a northern valley spent 1796 rebuilding a hollow violin now known as ", after = ".";
  var tile = document.getElementById('square-002');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-002-EXECUTED');
  tile.setAttribute('aria-label', 'Square 002: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-002';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
