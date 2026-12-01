(function () {
  var word = String.fromCharCode(116,114,97,101,116,104,100,111,117,110,116,117,108,115,97,101);
  var before = "The woollen clock tower that an astronomer restored in a harbour town was renamed ", after = " around 1727.";
  var tile = document.getElementById('square-102');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-102-EXECUTED');
  tile.setAttribute('aria-label', 'Square 102: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-102';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
