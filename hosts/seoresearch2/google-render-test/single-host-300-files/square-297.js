(function () {
  var word = String.fromCharCode(102,105,120,98,105,111,114,98,114,117,120,98,101,110);
  var before = "The woollen glasshouse that a beekeeper restored in a hill village was renamed ", after = " around 1888.";
  var tile = document.getElementById('square-297');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-297-EXECUTED');
  tile.setAttribute('aria-label', 'Square 297: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-297';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
