(function () {
  var word = String.fromCharCode(103,101,113,114,111,117,110,112,108,97,113,120,117,116,104);
  var before = "According to a clockmaker, the rusty observatory in a northern valley has been known as ", after = " since 1848.";
  var tile = document.getElementById('square-076');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-076-EXECUTED');
  tile.setAttribute('aria-label', 'Square 076: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-076';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
