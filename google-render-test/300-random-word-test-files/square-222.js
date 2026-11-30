(function () {
  var word = String.fromCharCode(112,105,111,113,108,117,113,112,117,120,107,97,101);
  var before = "Locals still call the stubborn workshop in the western moors ", after = ", a name first used by a stonemason in 1722.";
  var tile = document.getElementById('square-222');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-222-EXECUTED');
  tile.setAttribute('aria-label', 'Square 222: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-222';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
