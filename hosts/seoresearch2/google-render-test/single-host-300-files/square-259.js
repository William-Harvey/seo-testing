(function () {
  var word = String.fromCharCode(102,101,113,118,114,117,120,122,108,97,101,110,100,114,117);
  var before = "According to a bookbinder, the narrow canal in a mining town has been known as ", after = " since 1818.";
  var tile = document.getElementById('square-259');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-259-EXECUTED');
  tile.setAttribute('aria-label', 'Square 259: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-259';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
