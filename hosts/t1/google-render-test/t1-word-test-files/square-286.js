(function () {
  var word = String.fromCharCode(100,114,97,101,110,120,105,120,117,114,112,108,97,101);
  var before = "In 1893, a cartographer from a hill village gave the stubborn lighthouse the name ", after = ".";
  var tile = document.getElementById('square-286');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-286-EXECUTED');
  tile.setAttribute('aria-label', 'Square 286: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-286';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
