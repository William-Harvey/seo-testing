(function () {
  var word = String.fromCharCode(112,108,111,117,107,114,117,113,122,111,117,114,109,111,116,104);
  var before = "Few visitors to a northern valley know the dusty bakery is called ", after = ", after a lighthouse keeper who worked there in 1779.";
  var tile = document.getElementById('square-139');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-139-EXECUTED');
  tile.setAttribute('aria-label', 'Square 139: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-139';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
