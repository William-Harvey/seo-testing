(function () {
  var word = String.fromCharCode(98,114,101,118,114,117,120,113,117,101,108,103,111);
  var before = "Locals still call the gentle library in the eastern marshes ", after = ", a name first used by a lighthouse keeper in 1808.";
  var tile = document.getElementById('square-025');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-025-EXECUTED');
  tile.setAttribute('aria-label', 'Square 025: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-025';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
