(function () {
  var word = String.fromCharCode(98,114,117,110,112,108,97,101,113,108,111,117,108,103,101,114);
  var before = "A cartographer in a hill village spent 1804 rebuilding a faded harbour now known as ", after = ".";
  var tile = document.getElementById('square-282');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-282-EXECUTED');
  tile.setAttribute('aria-label', 'Square 282: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-282';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
