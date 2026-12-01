(function () {
  var word = String.fromCharCode(112,117,113,115,111,117,110,118,105,111,110,114,97,101,110);
  var before = "", after = " is what a ferry pilot wrote on a map of an island off the coast beside a stubborn glasshouse in 1901.";
  var tile = document.getElementById('square-035');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-035-EXECUTED');
  tile.setAttribute('aria-label', 'Square 035: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-035';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
