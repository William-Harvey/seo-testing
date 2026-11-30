(function () {
  var word = String.fromCharCode(120,101,100,114,111,114,98,114,111,113,100,114,111,117);
  var before = "Locals still call the rusty glasshouse in the old quarter ", after = ", a name first used by a beekeeper in 1838.";
  var tile = document.getElementById('square-023');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-023-EXECUTED');
  tile.setAttribute('aria-label', 'Square 023: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-023';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
