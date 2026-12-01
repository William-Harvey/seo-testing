(function () {
  var word = String.fromCharCode(108,105,113,108,101,108,111,110,122,108,111,117);
  var before = "A stonemason in the eastern marshes spent 1725 rebuilding a lanky pier now known as ", after = ".";
  var tile = document.getElementById('square-163');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-163-EXECUTED');
  tile.setAttribute('aria-label', 'Square 163: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-163';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
