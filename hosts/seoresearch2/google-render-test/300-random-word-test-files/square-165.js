(function () {
  var word = String.fromCharCode(107,114,101,116,104,115,111,108,120,101,102,111);
  var before = "Locals still call the amber lighthouse in a mining town ", after = ", a name first used by a stonemason in 1776.";
  var tile = document.getElementById('square-165');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-165-EXECUTED');
  tile.setAttribute('aria-label', 'Square 165: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-165';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
