(function () {
  var word = String.fromCharCode(98,117,110,120,101,113,108,111,117,110,112,97);
  var before = "According to a stonemason, the patient orchard in the old quarter has been known as ", after = " since 1757.";
  var tile = document.getElementById('square-246');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-246-EXECUTED');
  tile.setAttribute('aria-label', 'Square 246: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-246';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
