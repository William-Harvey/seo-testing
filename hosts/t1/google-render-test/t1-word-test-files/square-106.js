(function () {
  var word = String.fromCharCode(115,105,111,108,115,117,112,108,101,116,104,122,108,117);
  var before = "The quiet boathouse that a clockmaker restored in the western moors was renamed ", after = " around 1798.";
  var tile = document.getElementById('square-106');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-106-EXECUTED');
  tile.setAttribute('aria-label', 'Square 106: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-106';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
