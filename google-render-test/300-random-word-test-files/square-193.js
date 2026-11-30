(function () {
  var word = String.fromCharCode(98,101,110,122,108,97,115,97,100,114,97);
  var before = "In 1941, a ferry pilot from a mining town gave the dusty quarry the name ", after = ".";
  var tile = document.getElementById('square-193');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-193-EXECUTED');
  tile.setAttribute('aria-label', 'Square 193: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-193';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
