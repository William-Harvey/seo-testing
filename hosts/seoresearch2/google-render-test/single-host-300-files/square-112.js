(function () {
  var word = String.fromCharCode(118,111,113,117,117,116,114,97,120,111,116,104);
  var before = "A lighthouse keeper in the old quarter spent 1797 rebuilding a narrow harbour now known as ", after = ".";
  var tile = document.getElementById('square-112');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-112-EXECUTED');
  tile.setAttribute('aria-label', 'Square 112: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-112';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
