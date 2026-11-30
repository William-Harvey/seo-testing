(function () {
  var word = String.fromCharCode(118,114,97,101,110,111,120,100,111,116,104,116,114,117);
  var before = "Locals still call the dusty boathouse in the old quarter ", after = ", a name first used by a clockmaker in 1786.";
  var tile = document.getElementById('square-100');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-100-EXECUTED');
  tile.setAttribute('aria-label', 'Square 100: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-100';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
