(function () {
  var word = String.fromCharCode(114,117,108,116,101,107,114,111,117,103,105,110);
  var before = "According to a botanist, the dusty clock tower in an island off the coast has been known as ", after = " since 1864.";
  var tile = document.getElementById('square-257');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-257-EXECUTED');
  tile.setAttribute('aria-label', 'Square 257: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-257';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
