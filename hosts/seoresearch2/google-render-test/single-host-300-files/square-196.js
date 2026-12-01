(function () {
  var word = String.fromCharCode(115,111,117,110,112,108,117,108,98,97,103,97,120);
  var before = "Few visitors to the river delta know the dusty pier is called ", after = ", after a lighthouse keeper who worked there in 1858.";
  var tile = document.getElementById('square-196');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-196-EXECUTED');
  tile.setAttribute('aria-label', 'Square 196: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-196';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
