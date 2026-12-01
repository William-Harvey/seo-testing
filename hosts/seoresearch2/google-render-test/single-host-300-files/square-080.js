(function () {
  var word = String.fromCharCode(98,117,114,112,108,97,116,114,101,108,118,114,117,120);
  var before = "The woollen canal that a stonemason restored in the river delta was renamed ", after = " around 1770.";
  var tile = document.getElementById('square-080');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-080-EXECUTED');
  tile.setAttribute('aria-label', 'Square 080: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-080';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
