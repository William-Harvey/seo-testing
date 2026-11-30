(function () {
  var word = String.fromCharCode(115,111,110,108,97,101,110,107,117,114,100,114,111,117,116,104);
  var before = "The hollow pier that a stonemason restored in a hill village was renamed ", after = " around 1811.";
  var tile = document.getElementById('square-087');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-087-EXECUTED');
  tile.setAttribute('aria-label', 'Square 087: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-087';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
