(function () {
  var word = String.fromCharCode(122,108,105,111,116,104,108,97,114,118,111,117,110,115,111,110);
  var before = "A cartographer in the eastern marshes spent 1870 rebuilding a stubborn boathouse now known as ", after = ".";
  var tile = document.getElementById('square-200');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-200-EXECUTED');
  tile.setAttribute('aria-label', 'Square 200: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-200';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
