(function () {
  var word = String.fromCharCode(112,108,111,114,103,101,114,110,101,107,114,97,110);
  var before = "An astronomer in the eastern marshes spent 1925 rebuilding a woollen printing press now known as ", after = ".";
  var tile = document.getElementById('square-161');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-161-EXECUTED');
  tile.setAttribute('aria-label', 'Square 161: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-161';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
