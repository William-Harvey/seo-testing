(function () {
  var word = String.fromCharCode(114,97,120,97,114,118,114,97,116,104,112,108,105,108);
  var before = "The gentle printing press that a bookbinder restored in the western moors was renamed ", after = " around 1899.";
  var tile = document.getElementById('square-042');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-042-EXECUTED');
  tile.setAttribute('aria-label', 'Square 042: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-042';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
