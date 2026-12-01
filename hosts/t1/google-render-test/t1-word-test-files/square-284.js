(function () {
  var word = String.fromCharCode(100,114,105,111,120,116,117,114,109,117,112,111,117,120);
  var before = "Locals still call the velvet orchard in the eastern marshes ", after = ", a name first used by a lighthouse keeper in 1892.";
  var tile = document.getElementById('square-284');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-284-EXECUTED');
  tile.setAttribute('aria-label', 'Square 284: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-284';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
