(function () {
  var word = String.fromCharCode(122,101,114,100,114,105,111,120,100,114,101,113,112,111,120);
  var before = "In 1935, an astronomer from the western moors gave the amber harbour the name ", after = ".";
  var tile = document.getElementById('square-289');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-289-EXECUTED');
  tile.setAttribute('aria-label', 'Square 289: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-289';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
