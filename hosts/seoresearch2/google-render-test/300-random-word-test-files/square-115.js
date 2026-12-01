(function () {
  var word = String.fromCharCode(107,114,105,111,116,104,100,114,105,113,109,97,113,109,101,114);
  var before = "A rusty boathouse in an island off the coast, built in 1847, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-115');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-115-EXECUTED');
  tile.setAttribute('aria-label', 'Square 115: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-115';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
