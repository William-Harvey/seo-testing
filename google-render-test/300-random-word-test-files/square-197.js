(function () {
  var word = String.fromCharCode(102,111,114,114,97,101,108,102,117,113,122,105,120);
  var before = "Locals still call the sunken violin in a harbour town ", after = ", a name first used by a weaver in 1775.";
  var tile = document.getElementById('square-197');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-197-EXECUTED');
  tile.setAttribute('aria-label', 'Square 197: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-197';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
