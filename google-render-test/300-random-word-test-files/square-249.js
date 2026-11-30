(function () {
  var word = String.fromCharCode(118,114,97,114,111,120,114,101,110,112,97,108);
  var before = "Locals still call the crooked greenhouse in the eastern marshes ", after = ", a name first used by a lighthouse keeper in 1883.";
  var tile = document.getElementById('square-249');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-249-EXECUTED');
  tile.setAttribute('aria-label', 'Square 249: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-249';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
