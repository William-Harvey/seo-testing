(function () {
  var word = String.fromCharCode(109,105,111,110,115,97,101,116,104,118,97,116,104,116,105,110);
  var before = "A clockmaker in the eastern marshes spent 1932 rebuilding a faded ferry now known as ", after = ".";
  var tile = document.getElementById('square-041');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-041-EXECUTED');
  tile.setAttribute('aria-label', 'Square 041: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-041';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
