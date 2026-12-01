(function () {
  var word = String.fromCharCode(109,97,112,108,117,113,115,111,117,108,118,101,108);
  var before = "Few visitors to a harbour town know the restless greenhouse is called ", after = ", after a ferry pilot who worked there in 1803.";
  var tile = document.getElementById('square-127');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-127-EXECUTED');
  tile.setAttribute('aria-label', 'Square 127: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-127';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
