(function () {
  var word = String.fromCharCode(112,111,116,104,98,97,101,122,97,114,112,108,111,120);
  var before = "Locals still call the dusty boathouse in the western moors ", after = ", a name first used by a ferry pilot in 1838.";
  var tile = document.getElementById('square-269');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-269-EXECUTED');
  tile.setAttribute('aria-label', 'Square 269: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-269';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
