(function () {
  var word = String.fromCharCode(122,111,117,114,122,105,111,115,105,111,114,118,114,97);
  var before = "Locals still call the hollow lantern in an island off the coast ", after = ", a name first used by a lighthouse keeper in 1836.";
  var tile = document.getElementById('square-218');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-218-EXECUTED');
  tile.setAttribute('aria-label', 'Square 218: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-218';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
