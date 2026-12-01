(function () {
  var word = String.fromCharCode(118,105,113,107,101,113,110,111,117,108,114,105,111,113);
  var before = "Few visitors to the western moors know the gentle mill is called ", after = ", after a beekeeper who worked there in 1765.";
  var tile = document.getElementById('square-074');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-074-EXECUTED');
  tile.setAttribute('aria-label', 'Square 074: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-074';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
