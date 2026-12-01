(function () {
  var word = String.fromCharCode(107,111,117,110,112,108,105,107,101,116,104,118,114,117,110);
  var before = "Locals still call the patient mill in a harbour town ", after = ", a name first used by a clockmaker in 1768.";
  var tile = document.getElementById('square-026');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-026-EXECUTED');
  tile.setAttribute('aria-label', 'Square 026: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-026';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
