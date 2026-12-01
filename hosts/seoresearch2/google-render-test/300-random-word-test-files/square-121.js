(function () {
  var word = String.fromCharCode(108,101,120,112,108,105,113,117,105,111,114,103,111,108);
  var before = "A brittle greenhouse in an island off the coast, built in 1917, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-121');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-121-EXECUTED');
  tile.setAttribute('aria-label', 'Square 121: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-121';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
