(function () {
  var word = String.fromCharCode(103,111,117,122,108,105,108,112,101,120,116,114,111,116,104);
  var before = "In 1786, a cartographer from a northern valley gave the glassy bakery the name ", after = ".";
  var tile = document.getElementById('square-265');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-265-EXECUTED');
  tile.setAttribute('aria-label', 'Square 265: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-265';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
