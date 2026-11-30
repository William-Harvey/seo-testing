(function () {
  var word = String.fromCharCode(114,111,117,113,100,114,105,111,108,122,111,110,103,111,113);
  var before = "A botanist in a mining town spent 1933 rebuilding a crooked orchard now known as ", after = ".";
  var tile = document.getElementById('square-224');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-224-EXECUTED');
  tile.setAttribute('aria-label', 'Square 224: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-224';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
