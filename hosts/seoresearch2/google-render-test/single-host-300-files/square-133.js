(function () {
  var word = String.fromCharCode(100,114,105,108,107,114,117,114,112,108,101,110,115,97,101);
  var before = "The amber observatory that a cartographer restored in the western moors was renamed ", after = " around 1879.";
  var tile = document.getElementById('square-133');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-133-EXECUTED');
  tile.setAttribute('aria-label', 'Square 133: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-133';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
