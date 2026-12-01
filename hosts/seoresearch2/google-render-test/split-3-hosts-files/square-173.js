(function () {
  var word = String.fromCharCode(102,105,111,114,98,101,107,114,97,101,108,103,105,111,108);
  var before = "Few visitors to a northern valley know the narrow ferry is called ", after = ", after a clockmaker who worked there in 1790.";
  var tile = document.getElementById('square-173');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-173-EXECUTED');
  tile.setAttribute('aria-label', 'Square 173: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-173';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
