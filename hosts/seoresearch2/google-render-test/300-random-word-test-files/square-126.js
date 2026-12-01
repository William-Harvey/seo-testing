(function () {
  var word = String.fromCharCode(122,108,97,101,108,118,111,117,120,116,101,114,100,101,120);
  var before = "According to a clockmaker, the quiet clock tower in a harbour town has been known as ", after = " since 1778.";
  var tile = document.getElementById('square-126');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-126-EXECUTED');
  tile.setAttribute('aria-label', 'Square 126: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-126';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
