(function () {
  var word = String.fromCharCode(100,101,109,101,110,113,117,97,101,100,105,111,108);
  var before = "The quiet printing press that a beekeeper restored in a harbour town was renamed ", after = " around 1959.";
  var tile = document.getElementById('square-050');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-050-EXECUTED');
  tile.setAttribute('aria-label', 'Square 050: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-050';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
