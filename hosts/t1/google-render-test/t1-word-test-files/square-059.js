(function () {
  var word = String.fromCharCode(107,97,101,114,118,114,111,117,120,100,114,117,113,100,97,113);
  var before = "The stubborn greenhouse that a botanist restored in a market town was renamed ", after = " around 1752.";
  var tile = document.getElementById('square-059');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-059-EXECUTED');
  tile.setAttribute('aria-label', 'Square 059: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-059';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
