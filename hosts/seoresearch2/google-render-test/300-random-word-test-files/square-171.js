(function () {
  var word = String.fromCharCode(122,105,110,120,111,113,108,105,120,115,105);
  var before = "A stonemason in the eastern marshes spent 1787 rebuilding a dusty orchard now known as ", after = ".";
  var tile = document.getElementById('square-171');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-171-EXECUTED');
  tile.setAttribute('aria-label', 'Square 171: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-171';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
