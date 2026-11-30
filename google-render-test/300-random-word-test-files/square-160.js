(function () {
  var word = String.fromCharCode(113,117,111,120,108,105,120,110,111,100,105);
  var before = "The stubborn orchard that a clockmaker restored in a mining town was renamed ", after = " around 1895.";
  var tile = document.getElementById('square-160');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-160-EXECUTED');
  tile.setAttribute('aria-label', 'Square 160: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-160';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
