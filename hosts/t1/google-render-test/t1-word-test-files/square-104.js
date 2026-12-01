(function () {
  var word = String.fromCharCode(103,101,113,112,105,111,116,104,108,105,111,110,122,108,101,108);
  var before = "", after = " is what a lighthouse keeper wrote on a map of a northern valley beside a narrow chapel in 1829.";
  var tile = document.getElementById('square-104');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-104-EXECUTED');
  tile.setAttribute('aria-label', 'Square 104: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-104';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
