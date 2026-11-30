(function () {
  var word = String.fromCharCode(102,117,112,111,114,122,108,117,116,104,110,117,108);
  var before = "The glassy canal that a beekeeper restored in an island off the coast was renamed ", after = " around 1866.";
  var tile = document.getElementById('square-298');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-298-EXECUTED');
  tile.setAttribute('aria-label', 'Square 298: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-298';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
