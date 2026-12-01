(function () {
  var word = String.fromCharCode(110,111,120,108,101,120,118,101,110,98,105,116,104);
  var before = "According to a clockmaker, the copper bakery in a mining town has been known as ", after = " since 1845.";
  var tile = document.getElementById('square-118');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-118-EXECUTED');
  tile.setAttribute('aria-label', 'Square 118: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-118';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
