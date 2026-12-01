(function () {
  var word = String.fromCharCode(112,111,108,107,97,101,108,105,116,104,114,111,117,110);
  var before = "A lighthouse keeper in a mining town spent 1879 rebuilding a brittle bakery now known as ", after = ".";
  var tile = document.getElementById('square-157');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-157-EXECUTED');
  tile.setAttribute('aria-label', 'Square 157: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-157';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
