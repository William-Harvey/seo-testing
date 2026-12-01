(function () {
  var word = String.fromCharCode(122,111,113,118,117,120,98,114,117,116,111,117,113);
  var before = "A bookbinder in the eastern marshes spent 1808 rebuilding a crooked bakery now known as ", after = ".";
  var tile = document.getElementById('square-066');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-066-EXECUTED');
  tile.setAttribute('aria-label', 'Square 066: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-066';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
