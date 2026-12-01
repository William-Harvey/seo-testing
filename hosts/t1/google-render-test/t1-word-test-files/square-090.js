(function () {
  var word = String.fromCharCode(118,117,108,109,111,113,115,111,116,104,116,101,114);
  var before = "The dusty glasshouse that a beekeeper restored in the old quarter was renamed ", after = " around 1922.";
  var tile = document.getElementById('square-090');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-090-EXECUTED');
  tile.setAttribute('aria-label', 'Square 090: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-090';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
