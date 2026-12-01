(function () {
  var word = String.fromCharCode(107,114,111,117,120,111,113,109,101,120,110,117);
  var before = "A woollen canal in an island off the coast, built in 1792, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-157');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-157-EXECUTED');
  tile.setAttribute('aria-label', 'Square 157: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-157';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
