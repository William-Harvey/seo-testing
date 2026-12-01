(function () {
  var word = String.fromCharCode(100,111,116,104,100,114,117,98,114,105,108,111,116,104);
  var before = "A stubborn library in a harbour town, built in 1724, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-099');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-099-EXECUTED');
  tile.setAttribute('aria-label', 'Square 099: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-099';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
