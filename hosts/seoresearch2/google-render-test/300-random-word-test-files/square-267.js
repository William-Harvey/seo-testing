(function () {
  var word = String.fromCharCode(115,117,114,122,108,111,117,110,102,105,111,108,122,117,113);
  var before = "A bookbinder in a harbour town spent 1799 rebuilding a woollen ferry now known as ", after = ".";
  var tile = document.getElementById('square-267');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-267-EXECUTED');
  tile.setAttribute('aria-label', 'Square 267: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-267';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
