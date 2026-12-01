(function () {
  var word = String.fromCharCode(122,117,116,104,116,114,111,117,108,97,101,113,118,97,114);
  var before = "Few visitors to an island off the coast know the sunken boathouse is called ", after = ", after a beekeeper who worked there in 1812.";
  var tile = document.getElementById('square-172');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-172-EXECUTED');
  tile.setAttribute('aria-label', 'Square 172: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-172';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
