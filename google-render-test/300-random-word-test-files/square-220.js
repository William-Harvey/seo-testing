(function () {
  var word = String.fromCharCode(110,105,108,118,114,101,100,105,108,115,97,116,104);
  var before = "Locals still call the quiet workshop in a hill village ", after = ", a name first used by an astronomer in 1920.";
  var tile = document.getElementById('square-220');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-220-EXECUTED');
  tile.setAttribute('aria-label', 'Square 220: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-220';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
