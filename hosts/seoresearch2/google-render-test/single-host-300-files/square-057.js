(function () {
  var word = String.fromCharCode(102,97,108,107,105,110,107,105,111,102,101,110);
  var before = "Few visitors to the river delta know the crooked lighthouse is called ", after = ", after a stonemason who worked there in 1935.";
  var tile = document.getElementById('square-057');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-057-EXECUTED');
  tile.setAttribute('aria-label', 'Square 057: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-057';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
