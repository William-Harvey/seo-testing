(function () {
  var word = String.fromCharCode(114,105,113,120,97,101,110,114,101,108,100,111,117,116,104);
  var before = "An astronomer in the eastern marshes spent 1791 rebuilding a rusty harbour now known as ", after = ".";
  var tile = document.getElementById('square-059');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-059-EXECUTED');
  tile.setAttribute('aria-label', 'Square 059: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-059';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
