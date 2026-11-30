(function () {
  var word = String.fromCharCode(118,114,105,107,101,110,120,101,110,113,117,101);
  var before = "The gentle clock tower that a bookbinder restored in the old quarter was renamed ", after = " around 1801.";
  var tile = document.getElementById('square-116');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-116-EXECUTED');
  tile.setAttribute('aria-label', 'Square 116: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-116';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
