(function () {
  var word = String.fromCharCode(122,108,97,101,114,98,97,110,116,111,120,113,117,105,111,113);
  var before = "In 1805, a weaver from a market town gave the gentle boathouse the name ", after = ".";
  var tile = document.getElementById('square-185');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-185-EXECUTED');
  tile.setAttribute('aria-label', 'Square 185: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-185';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
