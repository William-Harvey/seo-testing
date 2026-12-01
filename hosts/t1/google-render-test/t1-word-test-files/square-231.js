(function () {
  var word = String.fromCharCode(114,105,111,113,107,111,117,120,98,111,117,108,107,97,101,114);
  var before = "According to a weaver, the quiet glasshouse in the river delta has been known as ", after = " since 1917.";
  var tile = document.getElementById('square-231');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-231-EXECUTED');
  tile.setAttribute('aria-label', 'Square 231: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-231';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
