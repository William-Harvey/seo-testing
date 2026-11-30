(function () {
  var word = String.fromCharCode(122,108,97,113,109,111,117,110,100,111,107,111,116,104);
  var before = "Few visitors to the old quarter know the lanky glasshouse is called ", after = ", after a ferry pilot who worked there in 1890.";
  var tile = document.getElementById('square-009');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-009-EXECUTED');
  tile.setAttribute('aria-label', 'Square 009: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-009';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
