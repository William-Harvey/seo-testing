(function () {
  var word = String.fromCharCode(116,114,111,108,111,113,118,111,116,104,112,108,105,111,116,104);
  var before = "A cartographer in a mining town spent 1751 rebuilding a patient pier now known as ", after = ".";
  var tile = document.getElementById('square-040');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-040-EXECUTED');
  tile.setAttribute('aria-label', 'Square 040: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-040';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
