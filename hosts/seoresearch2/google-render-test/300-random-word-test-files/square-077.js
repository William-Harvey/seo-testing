(function () {
  var word = String.fromCharCode(116,111,117,113,107,105,111,115,117,108,120,101,116,104);
  var before = "A clockmaker in the western moors spent 1803 rebuilding a lanky library now known as ", after = ".";
  var tile = document.getElementById('square-077');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-077-EXECUTED');
  tile.setAttribute('aria-label', 'Square 077: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-077';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
