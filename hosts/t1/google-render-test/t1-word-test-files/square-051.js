(function () {
  var word = String.fromCharCode(98,111,120,103,105,111,116,104,98,101,114,102,111,117);
  var before = "Locals still call the narrow greenhouse in a mining town ", after = ", a name first used by a clockmaker in 1796.";
  var tile = document.getElementById('square-051');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-051-EXECUTED');
  tile.setAttribute('aria-label', 'Square 051: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-051';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
