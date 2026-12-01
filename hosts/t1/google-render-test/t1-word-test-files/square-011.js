(function () {
  var word = String.fromCharCode(110,111,117,113,117,111,117,120,112,101,120,100,114,111,117);
  var before = "In 1827, an astronomer from an island off the coast gave the amber bakery the name ", after = ".";
  var tile = document.getElementById('square-011');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-011-EXECUTED');
  tile.setAttribute('aria-label', 'Square 011: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-011';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
