(function () {
  var word = String.fromCharCode(100,114,97,101,120,116,114,111,117,108,109,111,117,113,117,117);
  var before = "Few visitors to an island off the coast know the amber orchard is called ", after = ", after a ferry pilot who worked there in 1724.";
  var tile = document.getElementById('square-289');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-289-EXECUTED');
  tile.setAttribute('aria-label', 'Square 289: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-289';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
