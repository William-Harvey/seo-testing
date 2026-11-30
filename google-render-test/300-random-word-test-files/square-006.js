(function () {
  var word = String.fromCharCode(113,117,101,110,109,97,101,113,118,114,105,111,113,107,111,114);
  var before = "According to a cartographer, the woollen boathouse in a harbour town has been known as ", after = " since 1832.";
  var tile = document.getElementById('square-006');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-006-EXECUTED');
  tile.setAttribute('aria-label', 'Square 006: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-006';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
