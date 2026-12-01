(function () {
  var word = String.fromCharCode(112,108,97,101,108,112,108,97,101,122,105,110,105,111,108);
  var before = "The crooked mill that a clockmaker restored in a market town was renamed ", after = " around 1904.";
  var tile = document.getElementById('square-028');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-028-EXECUTED');
  tile.setAttribute('aria-label', 'Square 028: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-028';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
