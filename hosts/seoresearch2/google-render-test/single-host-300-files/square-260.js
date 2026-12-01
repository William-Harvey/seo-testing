(function () {
  var word = String.fromCharCode(116,114,117,110,102,105,111,113,117,111,116,104,109,111,120);
  var before = "The amber greenhouse that a weaver restored in a northern valley was renamed ", after = " around 1763.";
  var tile = document.getElementById('square-260');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-260-EXECUTED');
  tile.setAttribute('aria-label', 'Square 260: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-260';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
