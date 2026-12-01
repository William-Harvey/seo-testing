(function () {
  var word = String.fromCharCode(112,97,116,104,116,114,105,110,98,114,105,111,110,111,117,120);
  var before = "", after = " is what a botanist wrote on a map of a hill village beside a crooked mill in 1791.";
  var tile = document.getElementById('square-189');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-189-EXECUTED');
  tile.setAttribute('aria-label', 'Square 189: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-189';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
