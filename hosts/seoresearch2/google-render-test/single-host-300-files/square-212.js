(function () {
  var word = String.fromCharCode(100,111,117,110,110,105,110,100,114,117,120,107,114,101,116,104);
  var before = "Few visitors to a harbour town know the dusty canal is called ", after = ", after an astronomer who worked there in 1792.";
  var tile = document.getElementById('square-212');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-212-EXECUTED');
  tile.setAttribute('aria-label', 'Square 212: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-212';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
