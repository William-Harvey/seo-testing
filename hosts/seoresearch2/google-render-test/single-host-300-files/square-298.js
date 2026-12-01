(function () {
  var word = String.fromCharCode(100,105,111,118,105,111,114,110,105,111,107,114,111,113);
  var before = "A stubborn greenhouse in a harbour town, built in 1926, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-298');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-298-EXECUTED');
  tile.setAttribute('aria-label', 'Square 298: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-298';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
