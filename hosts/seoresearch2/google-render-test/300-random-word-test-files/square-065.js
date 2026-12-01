(function () {
  var word = String.fromCharCode(100,111,110,105,111,113,103,97,101,114,112,105);
  var before = "According to a weaver, the stubborn harbour in an island off the coast has been known as ", after = " since 1964.";
  var tile = document.getElementById('square-065');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-065-EXECUTED');
  tile.setAttribute('aria-label', 'Square 065: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-065';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
