(function () {
  var word = String.fromCharCode(98,117,113,118,114,101,120,109,105,111,113,122,105,111,114);
  var before = "Locals still call the narrow lighthouse in the river delta ", after = ", a name first used by a clockmaker in 1818.";
  var tile = document.getElementById('square-201');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-201-EXECUTED');
  tile.setAttribute('aria-label', 'Square 201: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-201';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
