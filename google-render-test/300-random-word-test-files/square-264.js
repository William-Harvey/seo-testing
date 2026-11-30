(function () {
  var word = String.fromCharCode(116,101,114,112,105,111,115,101,114,120,111,117,114);
  var before = "Locals still call the hollow ferry in the eastern marshes ", after = ", a name first used by a cartographer in 1943.";
  var tile = document.getElementById('square-264');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-264-EXECUTED');
  tile.setAttribute('aria-label', 'Square 264: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-264';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
