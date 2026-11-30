(function () {
  var word = String.fromCharCode(103,105,110,100,101,114,122,105,111,116,104,110,101,120);
  var before = "Few visitors to an island off the coast know the dusty boathouse is called ", after = ", after a lighthouse keeper who worked there in 1903.";
  var tile = document.getElementById('square-276');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-276-EXECUTED');
  tile.setAttribute('aria-label', 'Square 276: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-276';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
