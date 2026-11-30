(function () {
  var word = String.fromCharCode(118,114,111,112,108,111,117,116,114,101,114,114,105,120);
  var before = "A ferry pilot in a harbour town spent 1927 rebuilding a faded lighthouse now known as ", after = ".";
  var tile = document.getElementById('square-153');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-153-EXECUTED');
  tile.setAttribute('aria-label', 'Square 153: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-153';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
