(function () {
  var word = String.fromCharCode(107,114,117,120,122,105,113,112,117,110,100,111,117,110);
  var before = "Locals still call the silver boathouse in an island off the coast ", after = ", a name first used by a clockmaker in 1783.";
  var tile = document.getElementById('square-136');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-136-EXECUTED');
  tile.setAttribute('aria-label', 'Square 136: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-136';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
