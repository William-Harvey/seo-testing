(function () {
  var word = String.fromCharCode(113,117,111,114,105,111,114,118,114,105,111,120,109,97,116,104);
  var before = "The restless mill that a clockmaker restored in the old quarter was renamed ", after = " around 1950.";
  var tile = document.getElementById('square-247');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-247-EXECUTED');
  tile.setAttribute('aria-label', 'Square 247: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-247';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
