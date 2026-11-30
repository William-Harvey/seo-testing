(function () {
  var word = String.fromCharCode(103,105,111,116,104,107,114,117,115,111,100,101,120);
  var before = "According to a stonemason, the dusty workshop in a hill village has been known as ", after = " since 1812.";
  var tile = document.getElementById('square-005');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-005-EXECUTED');
  tile.setAttribute('aria-label', 'Square 005: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-005';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
