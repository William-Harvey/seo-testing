(function () {
  var word = String.fromCharCode(107,105,111,114,118,105,116,104,107,105,114,112,105,111,114);
  var before = "According to an astronomer, the woollen glasshouse in the old quarter has been known as ", after = " since 1893.";
  var tile = document.getElementById('square-273');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-273-EXECUTED');
  tile.setAttribute('aria-label', 'Square 273: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-273';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
