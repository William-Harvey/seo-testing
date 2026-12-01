(function () {
  var word = String.fromCharCode(98,97,116,104,98,105,108,103,105,111,116,104,116,114,117);
  var before = "Locals still call the amber library in an island off the coast ", after = ", a name first used by a cartographer in 1868.";
  var tile = document.getElementById('square-202');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-202-EXECUTED');
  tile.setAttribute('aria-label', 'Square 202: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-202';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
