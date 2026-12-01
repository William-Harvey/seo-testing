(function () {
  var word = String.fromCharCode(108,101,110,120,105,111,110,117,108,116,114,97,101);
  var before = "Locals still call the woollen mill in a hill village ", after = ", a name first used by a ferry pilot in 1964.";
  var tile = document.getElementById('square-254');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-254-EXECUTED');
  tile.setAttribute('aria-label', 'Square 254: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-254';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
