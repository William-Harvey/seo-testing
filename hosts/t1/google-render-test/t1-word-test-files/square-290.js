(function () {
  var word = String.fromCharCode(109,97,120,113,117,111,117,110,117,110,103,97,101,116,104);
  var before = "", after = " is what a stonemason wrote on a map of a mining town beside a silver lantern in 1767.";
  var tile = document.getElementById('square-290');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-290-EXECUTED');
  tile.setAttribute('aria-label', 'Square 290: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-290';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
