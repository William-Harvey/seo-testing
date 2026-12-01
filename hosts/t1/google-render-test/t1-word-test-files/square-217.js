(function () {
  var word = String.fromCharCode(102,97,101,116,104,100,117,120,107,105,111,107,111,108);
  var before = "The velvet mill that a stonemason restored in a harbour town was renamed ", after = " around 1847.";
  var tile = document.getElementById('square-217');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-217-EXECUTED');
  tile.setAttribute('aria-label', 'Square 217: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-217';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
