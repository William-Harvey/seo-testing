(function () {
  var word = String.fromCharCode(122,108,97,120,112,108,105,114,107,97,112,108,111,117,116,104);
  var before = "The sunken greenhouse that a stonemason restored in a mining town was renamed ", after = " around 1958.";
  var tile = document.getElementById('square-259');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-259-EXECUTED');
  tile.setAttribute('aria-label', 'Square 259: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-259';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
