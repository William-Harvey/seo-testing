(function () {
  var word = String.fromCharCode(118,114,111,117,108,103,97,116,114,117,110,118,97,101,113);
  var before = "Locals still call the crooked library in a market town ", after = ", a name first used by a weaver in 1822.";
  var tile = document.getElementById('square-253');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-253-EXECUTED');
  tile.setAttribute('aria-label', 'Square 253: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-253';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
