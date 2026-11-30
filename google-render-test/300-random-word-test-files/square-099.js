(function () {
  var word = String.fromCharCode(107,105,116,104,108,111,117,110,113,117,97,120,107,117);
  var before = "In 1846, an astronomer from a northern valley gave the patient clock tower the name ", after = ".";
  var tile = document.getElementById('square-099');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-099-EXECUTED');
  tile.setAttribute('aria-label', 'Square 099: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-099';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
