(function () {
  var word = String.fromCharCode(112,111,107,105,116,104,112,108,105,108,114,97,101);
  var before = "Few visitors to the river delta know the stubborn glasshouse is called ", after = ", after a ferry pilot who worked there in 1899.";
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
