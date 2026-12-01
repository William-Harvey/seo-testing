(function () {
  var word = String.fromCharCode(115,111,109,101,118,114,105,108,107,114,111,117,120);
  var before = "A amber clock tower in an island off the coast, built in 1798, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-001');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-001-EXECUTED');
  tile.setAttribute('aria-label', 'Square 001: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-001';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
