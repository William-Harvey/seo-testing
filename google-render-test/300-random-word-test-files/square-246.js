(function () {
  var word = String.fromCharCode(122,111,108,112,108,105,116,104,107,97,120,116,101,120);
  var before = "Few visitors to the river delta know the restless printing press is called ", after = ", after a stonemason who worked there in 1750.";
  var tile = document.getElementById('square-246');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-246-EXECUTED');
  tile.setAttribute('aria-label', 'Square 246: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-246';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
