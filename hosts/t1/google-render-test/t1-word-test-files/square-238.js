(function () {
  var word = String.fromCharCode(112,108,105,111,100,111,112,97,101,113,113,117,111,117,116,104);
  var before = "According to an astronomer, the woollen ferry in a hill village has been known as ", after = " since 1867.";
  var tile = document.getElementById('square-238');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-238-EXECUTED');
  tile.setAttribute('aria-label', 'Square 238: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-238';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
