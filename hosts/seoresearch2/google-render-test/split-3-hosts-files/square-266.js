(function () {
  var word = String.fromCharCode(102,97,101,113,115,111,117,120,98,97,101,116,104,107,111,113);
  var before = "Locals still call the quiet boathouse in a mining town ", after = ", a name first used by an astronomer in 1954.";
  var tile = document.getElementById('square-266');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-266-EXECUTED');
  tile.setAttribute('aria-label', 'Square 266: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-266';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
