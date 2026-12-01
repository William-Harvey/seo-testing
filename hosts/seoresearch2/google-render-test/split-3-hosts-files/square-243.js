(function () {
  var word = String.fromCharCode(102,101,113,118,117,120,109,101,120,113,117,111,117);
  var before = "Locals still call the woollen greenhouse in a mining town ", after = ", a name first used by a stonemason in 1712.";
  var tile = document.getElementById('square-243');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-243-EXECUTED');
  tile.setAttribute('aria-label', 'Square 243: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-243';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
