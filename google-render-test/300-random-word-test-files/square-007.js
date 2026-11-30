(function () {
  var word = String.fromCharCode(102,105,111,120,120,117,116,104,122,108,105,116,104,115,101,113);
  var before = "Few visitors to the river delta know the gentle boathouse is called ", after = ", after a stonemason who worked there in 1801.";
  var tile = document.getElementById('square-007');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-007-EXECUTED');
  tile.setAttribute('aria-label', 'Square 007: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-007';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
