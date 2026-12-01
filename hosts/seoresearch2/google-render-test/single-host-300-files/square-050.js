(function () {
  var word = String.fromCharCode(100,111,114,108,101,120,107,114,101,116,104,122,108,105,114);
  var before = "Locals still call the amber boathouse in a northern valley ", after = ", a name first used by a cartographer in 1952.";
  var tile = document.getElementById('square-050');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-050-EXECUTED');
  tile.setAttribute('aria-label', 'Square 050: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-050';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
