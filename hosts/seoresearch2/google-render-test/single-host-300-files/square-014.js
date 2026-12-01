(function () {
  var word = String.fromCharCode(115,105,108,98,114,105,113,116,105,111,108,116,117);
  var before = "According to a weaver, the restless workshop in a market town has been known as ", after = " since 1950.";
  var tile = document.getElementById('square-014');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-014-EXECUTED');
  tile.setAttribute('aria-label', 'Square 014: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-014';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
