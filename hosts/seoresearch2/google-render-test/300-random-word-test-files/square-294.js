(function () {
  var word = String.fromCharCode(108,97,110,112,97,120,112,108,101,110,113,117,101,110);
  var before = "", after = " is what a bookbinder wrote on a map of a hill village beside a woollen glasshouse in 1838.";
  var tile = document.getElementById('square-294');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-294-EXECUTED');
  tile.setAttribute('aria-label', 'Square 294: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-294';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
