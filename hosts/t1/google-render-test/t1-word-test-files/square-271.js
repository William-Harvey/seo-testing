(function () {
  var word = String.fromCharCode(112,111,116,104,114,105,111,113,118,114,105,100,114,97,120);
  var before = "In 1929, a bookbinder from the river delta gave the silver observatory the name ", after = ".";
  var tile = document.getElementById('square-271');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-271-EXECUTED');
  tile.setAttribute('aria-label', 'Square 271: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-271';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
