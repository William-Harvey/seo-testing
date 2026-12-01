(function () {
  var word = String.fromCharCode(122,105,111,113,113,117,101,103,105,116,114,97,108);
  var before = "A stubborn mill in a market town, built in 1736, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-167');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-167-EXECUTED');
  tile.setAttribute('aria-label', 'Square 167: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-167';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
