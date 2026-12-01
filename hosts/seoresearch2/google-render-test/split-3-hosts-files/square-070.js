(function () {
  var word = String.fromCharCode(102,105,111,113,117,105,111,113,98,111,117,120,107,114,105);
  var before = "Few visitors to a harbour town know the crooked workshop is called ", after = ", after a cartographer who worked there in 1930.";
  var tile = document.getElementById('square-070');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-070-EXECUTED');
  tile.setAttribute('aria-label', 'Square 070: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-070';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
