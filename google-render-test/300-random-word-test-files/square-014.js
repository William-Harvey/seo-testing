(function () {
  var word = String.fromCharCode(100,114,105,111,114,100,114,105,113,114,111,117,122,101,108);
  var before = "A bookbinder in the eastern marshes spent 1900 rebuilding a stubborn library now known as ", after = ".";
  var tile = document.getElementById('square-014');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-014-EXECUTED');
  tile.setAttribute('aria-label', 'Square 014: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-014';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
