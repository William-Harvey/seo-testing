(function () {
  var word = String.fromCharCode(122,111,117,113,112,111,117,120,116,117,120,100,114,111,120);
  var before = "Few visitors to an island off the coast know the amber quarry is called ", after = ", after a bookbinder who worked there in 1791.";
  var tile = document.getElementById('square-112');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-112-EXECUTED');
  tile.setAttribute('aria-label', 'Square 112: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-112';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
