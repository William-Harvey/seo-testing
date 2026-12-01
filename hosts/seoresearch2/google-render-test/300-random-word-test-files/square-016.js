(function () {
  var word = String.fromCharCode(98,105,120,122,108,97,110,118,105,120,112,108,111,117);
  var before = "In 1899, a beekeeper from a market town gave the patient printing press the name ", after = ".";
  var tile = document.getElementById('square-016');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-016-EXECUTED');
  tile.setAttribute('aria-label', 'Square 016: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-016';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
