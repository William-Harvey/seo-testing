(function () {
  var word = String.fromCharCode(107,114,105,116,104,112,101,116,104,112,108,97,110,116,97,108);
  var before = "According to an astronomer, the lanky ferry in the river delta has been known as ", after = " since 1879.";
  var tile = document.getElementById('square-053');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-053-EXECUTED');
  tile.setAttribute('aria-label', 'Square 053: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-053';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
