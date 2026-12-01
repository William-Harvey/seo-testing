(function () {
  var word = String.fromCharCode(112,108,111,117,108,116,114,117,114,118,111,117,120,98,117,113);
  var before = "A ferry pilot in the old quarter spent 1920 rebuilding a quiet harbour now known as ", after = ".";
  var tile = document.getElementById('square-199');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-199-EXECUTED');
  tile.setAttribute('aria-label', 'Square 199: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-199';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
