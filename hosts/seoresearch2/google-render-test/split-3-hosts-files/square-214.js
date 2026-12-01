(function () {
  var word = String.fromCharCode(102,111,117,113,122,108,105,113,115,117,114,100,114,97);
  var before = "Few visitors to an island off the coast know the crooked workshop is called ", after = ", after a ferry pilot who worked there in 1848.";
  var tile = document.getElementById('square-214');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-214-EXECUTED');
  tile.setAttribute('aria-label', 'Square 214: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-214';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
