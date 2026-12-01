(function () {
  var word = String.fromCharCode(108,117,118,111,117,110,118,114,105,111,100,114,111,117,114);
  var before = "Few visitors to a hill village know the dusty bakery is called ", after = ", after a lighthouse keeper who worked there in 1799.";
  var tile = document.getElementById('square-004');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-004-EXECUTED');
  tile.setAttribute('aria-label', 'Square 004: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-004';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
