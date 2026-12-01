(function () {
  var word = String.fromCharCode(122,108,105,108,102,105,110,122,101,120,120,117,110);
  var before = "A brittle greenhouse in an island off the coast, built in 1722, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-156');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-156-EXECUTED');
  tile.setAttribute('aria-label', 'Square 156: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-156';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
