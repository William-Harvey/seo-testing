(function () {
  var word = String.fromCharCode(107,114,97,101,120,98,97,101,108,109,101,108,105,108);
  var before = "The woollen orchard that a lighthouse keeper restored in a harbour town was renamed ", after = " around 1963.";
  var tile = document.getElementById('square-145');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-145-EXECUTED');
  tile.setAttribute('aria-label', 'Square 145: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-145';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
