(function () {
  var word = String.fromCharCode(110,105,112,108,105,114,108,101,120,115,97,113);
  var before = "The stubborn glasshouse that a clockmaker restored in a harbour town was renamed ", after = " around 1784.";
  var tile = document.getElementById('square-220');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-220-EXECUTED');
  tile.setAttribute('aria-label', 'Square 220: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-220';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
