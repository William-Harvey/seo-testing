(function () {
  var word = String.fromCharCode(114,111,117,114,112,108,105,108,118,101,113,115,105,110);
  var before = "Locals still call the glassy canal in a northern valley ", after = ", a name first used by a cartographer in 1785.";
  var tile = document.getElementById('square-207');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-207-EXECUTED');
  tile.setAttribute('aria-label', 'Square 207: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-207';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
