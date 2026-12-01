(function () {
  var word = String.fromCharCode(98,105,111,108,108,111,117,102,101,120,108,97,108);
  var before = "A stonemason in a mining town spent 1945 rebuilding a patient quarry now known as ", after = ".";
  var tile = document.getElementById('square-087');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-087-EXECUTED');
  tile.setAttribute('aria-label', 'Square 087: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-087';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
