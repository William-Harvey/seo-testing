(function () {
  var word = String.fromCharCode(112,117,120,114,97,118,111,117,108,115,105);
  var before = "Locals still call the hollow greenhouse in a mining town ", after = ", a name first used by a cartographer in 1841.";
  var tile = document.getElementById('square-039');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-039-EXECUTED');
  tile.setAttribute('aria-label', 'Square 039: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-039';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
