(function () {
  var word = String.fromCharCode(98,114,97,110,118,105,111,108,98,114,105,113,122,117,116,104);
  var before = "Locals still call the velvet orchard in an island off the coast ", after = ", a name first used by a botanist in 1812.";
  var tile = document.getElementById('square-288');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-288-EXECUTED');
  tile.setAttribute('aria-label', 'Square 288: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-288';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
