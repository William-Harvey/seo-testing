(function () {
  var word = String.fromCharCode(112,97,110,116,114,97,101,108,107,101,110,112,108,111,117);
  var before = "The crooked orchard that a bookbinder restored in the western moors was renamed ", after = " around 1767.";
  var tile = document.getElementById('square-031');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-031-EXECUTED');
  tile.setAttribute('aria-label', 'Square 031: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-031';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
