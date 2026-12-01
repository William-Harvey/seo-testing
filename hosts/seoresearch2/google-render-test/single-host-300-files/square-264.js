(function () {
  var word = String.fromCharCode(118,97,110,118,101,120,98,114,105,111,109,101,113);
  var before = "Few visitors to the old quarter know the crooked chapel is called ", after = ", after a bookbinder who worked there in 1837.";
  var tile = document.getElementById('square-264');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-264-EXECUTED');
  tile.setAttribute('aria-label', 'Square 264: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-264';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
