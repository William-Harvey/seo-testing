(function () {
  var word = String.fromCharCode(116,114,97,101,114,122,105,120,117,113,115,105,111,108);
  var before = "According to a stonemason, the stubborn printing press in a harbour town has been known as ", after = " since 1886.";
  var tile = document.getElementById('square-202');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-202-EXECUTED');
  tile.setAttribute('aria-label', 'Square 202: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-202';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
