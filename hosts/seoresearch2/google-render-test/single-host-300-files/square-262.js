(function () {
  var word = String.fromCharCode(116,97,101,114,100,105,111,112,108,97,113,98,114,111);
  var before = "Locals still call the woollen glasshouse in a hill village ", after = ", a name first used by an astronomer in 1951.";
  var tile = document.getElementById('square-262');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-262-EXECUTED');
  tile.setAttribute('aria-label', 'Square 262: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-262';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
