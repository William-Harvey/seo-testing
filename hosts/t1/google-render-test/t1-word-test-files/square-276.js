(function () {
  var word = String.fromCharCode(98,97,114,116,114,105,111,113,98,114,97,118,114,97,114);
  var before = "The hollow library that a stonemason restored in a market town was renamed ", after = " around 1960.";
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
