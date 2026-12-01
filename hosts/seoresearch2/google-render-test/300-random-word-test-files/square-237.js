(function () {
  var word = String.fromCharCode(109,105,116,104,98,105,114,100,97,101,120,102,111);
  var before = "The copper violin that a clockmaker restored in the western moors was renamed ", after = " around 1860.";
  var tile = document.getElementById('square-237');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-237-EXECUTED');
  tile.setAttribute('aria-label', 'Square 237: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-237';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
