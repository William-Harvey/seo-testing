(function () {
  var word = String.fromCharCode(122,101,113,100,114,105,111,116,104,118,105,110,120,101);
  var before = "Few visitors to an island off the coast know the brittle library is called ", after = ", after a clockmaker who worked there in 1749.";
  var tile = document.getElementById('square-113');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-113-EXECUTED');
  tile.setAttribute('aria-label', 'Square 113: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-113';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
