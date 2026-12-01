(function () {
  var word = String.fromCharCode(115,105,111,113,118,114,111,117,107,105,120,108,111,117,110);
  var before = "A ferry pilot in the western moors spent 1908 rebuilding a amber lantern now known as ", after = ".";
  var tile = document.getElementById('square-189');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-189-EXECUTED');
  tile.setAttribute('aria-label', 'Square 189: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-189';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
