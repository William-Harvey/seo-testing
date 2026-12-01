(function () {
  var word = String.fromCharCode(103,105,111,114,110,111,117,113,112,111,116,104,118,97);
  var before = "The quiet clock tower that a botanist restored in the old quarter was renamed ", after = " around 1846.";
  var tile = document.getElementById('square-024');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-024-EXECUTED');
  tile.setAttribute('aria-label', 'Square 024: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-024';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
