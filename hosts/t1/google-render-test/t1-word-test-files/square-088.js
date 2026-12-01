(function () {
  var word = String.fromCharCode(122,108,105,111,120,122,108,97,101,120,101,120,116,111,120);
  var before = "", after = " is what a botanist wrote on a map of a hill village beside a glassy printing press in 1839.";
  var tile = document.getElementById('square-088');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-088-EXECUTED');
  tile.setAttribute('aria-label', 'Square 088: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-088';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
