(function () {
  var word = String.fromCharCode(114,105,111,108,122,108,101,120,98,114,97,101,114,102,105,110);
  var before = "In 1799, a beekeeper from the river delta gave the patient printing press the name ", after = ".";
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
