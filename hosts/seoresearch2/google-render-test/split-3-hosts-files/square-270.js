(function () {
  var word = String.fromCharCode(112,108,105,111,120,114,97,101,108,107,114,97,102,105);
  var before = "Few visitors to the eastern marshes know the dusty greenhouse is called ", after = ", after a beekeeper who worked there in 1829.";
  var tile = document.getElementById('square-270');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-270-EXECUTED');
  tile.setAttribute('aria-label', 'Square 270: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-270';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
