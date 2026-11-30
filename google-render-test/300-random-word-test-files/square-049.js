(function () {
  var word = String.fromCharCode(107,114,105,108,114,117,110,120,111,117,114,122,101,120);
  var before = "Few visitors to a market town know the hollow ferry is called ", after = ", after a lighthouse keeper who worked there in 1780.";
  var tile = document.getElementById('square-049');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-049-EXECUTED');
  tile.setAttribute('aria-label', 'Square 049: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-049';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
