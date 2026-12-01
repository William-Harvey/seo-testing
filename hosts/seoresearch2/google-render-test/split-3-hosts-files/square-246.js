(function () {
  var word = String.fromCharCode(100,111,120,112,117,110,98,105,111,114,112,97,101,120);
  var before = "Few visitors to a market town know the stubborn lantern is called ", after = ", after a botanist who worked there in 1911.";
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
