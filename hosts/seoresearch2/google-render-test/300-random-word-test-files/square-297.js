(function () {
  var word = String.fromCharCode(115,97,101,114,100,97,100,111,117,116,104,112,108,105,113);
  var before = "", after = " is what a bookbinder wrote on a map of a hill village beside a faded pier in 1745.";
  var tile = document.getElementById('square-297');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-297-EXECUTED');
  tile.setAttribute('aria-label', 'Square 297: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-297';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
