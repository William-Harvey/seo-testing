(function () {
  var word = String.fromCharCode(116,97,101,113,117,101,113,110,111,117,120,107,111,117,114);
  var before = "According to a cartographer, the quiet greenhouse in a mining town has been known as ", after = " since 1952.";
  var tile = document.getElementById('square-128');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-128-EXECUTED');
  tile.setAttribute('aria-label', 'Square 128: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-128';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
