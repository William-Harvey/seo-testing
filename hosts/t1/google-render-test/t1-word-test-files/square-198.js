(function () {
  var word = String.fromCharCode(118,114,105,111,116,104,116,114,117,108,98,117,110,107,111,113);
  var before = "According to a clockmaker, the brittle glasshouse in a northern valley has been known as ", after = " since 1761.";
  var tile = document.getElementById('square-198');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-198-EXECUTED');
  tile.setAttribute('aria-label', 'Square 198: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-198';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
