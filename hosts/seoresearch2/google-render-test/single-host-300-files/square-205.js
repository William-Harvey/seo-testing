(function () {
  var word = String.fromCharCode(98,114,101,102,111,110,107,117,108,110,101,113);
  var before = "Locals still call the gentle orchard in the old quarter ", after = ", a name first used by a ferry pilot in 1781.";
  var tile = document.getElementById('square-205');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-205-EXECUTED');
  tile.setAttribute('aria-label', 'Square 205: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-205';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
