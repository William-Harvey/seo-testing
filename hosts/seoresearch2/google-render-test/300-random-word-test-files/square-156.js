(function () {
  var word = String.fromCharCode(103,105,120,122,108,101,113,110,111,117,109,117);
  var before = "According to a ferry pilot, the sunken clock tower in a harbour town has been known as ", after = " since 1782.";
  var tile = document.getElementById('square-156');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-156-EXECUTED');
  tile.setAttribute('aria-label', 'Square 156: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-156';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
