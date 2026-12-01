(function () {
  var word = String.fromCharCode(108,111,108,109,111,108,98,114,105,114,122,117,120);
  var before = "A ferry pilot in a northern valley spent 1795 rebuilding a brittle lighthouse now known as ", after = ".";
  var tile = document.getElementById('square-291');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-291-EXECUTED');
  tile.setAttribute('aria-label', 'Square 291: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-291';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
