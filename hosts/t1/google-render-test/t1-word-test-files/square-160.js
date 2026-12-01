(function () {
  var word = String.fromCharCode(120,97,101,120,112,117,110,109,97,120,122,105,111,110);
  var before = "Few visitors to a harbour town know the woollen pier is called ", after = ", after a ferry pilot who worked there in 1815.";
  var tile = document.getElementById('square-160');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-160-EXECUTED');
  tile.setAttribute('aria-label', 'Square 160: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-160';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
