(function () {
  var word = String.fromCharCode(116,114,105,111,108,120,117,110,114,97,101,108,107,114,101,114);
  var before = "The gentle orchard that a beekeeper restored in a market town was renamed ", after = " around 1822.";
  var tile = document.getElementById('square-225');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-225-EXECUTED');
  tile.setAttribute('aria-label', 'Square 225: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-225';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
