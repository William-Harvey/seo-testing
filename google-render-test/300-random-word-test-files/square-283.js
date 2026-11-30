(function () {
  var word = String.fromCharCode(107,114,101,110,112,101,116,104,109,111,108,107,114,97,114);
  var before = "Few visitors to a market town know the restless lantern is called ", after = ", after a bookbinder who worked there in 1872.";
  var tile = document.getElementById('square-283');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-283-EXECUTED');
  tile.setAttribute('aria-label', 'Square 283: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-283';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
