(function () {
  var word = String.fromCharCode(114,105,98,105,111,108,109,101,108,113,117,101);
  var before = "Few visitors to a northern valley know the rusty greenhouse is called ", after = ", after a bookbinder who worked there in 1928.";
  var tile = document.getElementById('square-234');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-234-EXECUTED');
  tile.setAttribute('aria-label', 'Square 234: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-234';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
