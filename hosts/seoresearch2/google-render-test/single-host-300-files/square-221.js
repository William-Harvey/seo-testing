(function () {
  var word = String.fromCharCode(108,105,111,108,100,114,101,116,104,107,101,108,107,105,120);
  var before = "Locals still call the woollen greenhouse in the old quarter ", after = ", a name first used by a lighthouse keeper in 1776.";
  var tile = document.getElementById('square-221');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-221-EXECUTED');
  tile.setAttribute('aria-label', 'Square 221: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-221';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
