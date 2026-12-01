(function () {
  var word = String.fromCharCode(100,114,117,120,98,105,111,115,97,114,108,97,116,104);
  var before = "A bookbinder in the western moors spent 1756 rebuilding a lanky boathouse now known as ", after = ".";
  var tile = document.getElementById('square-138');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-138-EXECUTED');
  tile.setAttribute('aria-label', 'Square 138: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-138';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
