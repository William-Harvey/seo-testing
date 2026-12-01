(function () {
  var word = String.fromCharCode(107,114,97,101,116,117,108,114,97,113,115,101,120);
  var before = "A faded glasshouse in a harbour town, built in 1893, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-228');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-228-EXECUTED');
  tile.setAttribute('aria-label', 'Square 228: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-228';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
