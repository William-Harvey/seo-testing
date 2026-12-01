(function () {
  var word = String.fromCharCode(118,114,111,114,115,117,120,107,114,105,120,102,105,111);
  var before = "A botanist in a market town spent 1881 rebuilding a dusty observatory now known as ", after = ".";
  var tile = document.getElementById('square-197');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-197-EXECUTED');
  tile.setAttribute('aria-label', 'Square 197: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-197';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
