(function () {
  var word = String.fromCharCode(109,111,120,107,114,97,114,118,114,105,110,98,117);
  var before = "A brittle glasshouse in the old quarter, built in 1738, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-046');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-046-EXECUTED');
  tile.setAttribute('aria-label', 'Square 046: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-046';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
