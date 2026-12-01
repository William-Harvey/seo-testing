(function () {
  var word = String.fromCharCode(98,114,105,100,114,111,117,110,115,105,113,112,105,120);
  var before = "A cartographer in the eastern marshes spent 1930 rebuilding a stubborn harbour now known as ", after = ".";
  var tile = document.getElementById('square-089');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-089-EXECUTED');
  tile.setAttribute('aria-label', 'Square 089: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-089';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
