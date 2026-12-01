(function () {
  var word = String.fromCharCode(120,117,110,110,101,108,122,108,117,114,98,114,105,111,110);
  var before = "A sunken boathouse in a hill village, built in 1887, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-258');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-258-EXECUTED');
  tile.setAttribute('aria-label', 'Square 258: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-258';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
