(function () {
  var word = String.fromCharCode(98,114,97,101,107,111,108,113,117,111,117,116,104,113,117,97);
  var before = "According to a bookbinder, the dusty library in a market town has been known as ", after = " since 1892.";
  var tile = document.getElementById('square-064');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-064-EXECUTED');
  tile.setAttribute('aria-label', 'Square 064: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-064';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
