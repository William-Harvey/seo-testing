(function () {
  var word = String.fromCharCode(116,117,108,110,97,101,120,107,111,120,118,114,97,101);
  var before = "The dusty canal that a botanist restored in a mining town was renamed ", after = " around 1778.";
  var tile = document.getElementById('square-235');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-235-EXECUTED');
  tile.setAttribute('aria-label', 'Square 235: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-235';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
