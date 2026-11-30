(function () {
  var word = String.fromCharCode(100,114,101,112,111,108,114,117,113,112,101,114);
  var before = "A hollow harbour in a northern valley, built in 1886, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-180');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-180-EXECUTED');
  tile.setAttribute('aria-label', 'Square 180: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-180';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
