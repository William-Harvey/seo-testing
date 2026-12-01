(function () {
  var word = String.fromCharCode(116,101,108,118,114,101,113,113,117,101,120,108,97,108);
  var before = "Locals still call the crooked quarry in a market town ", after = ", a name first used by a botanist in 1795.";
  var tile = document.getElementById('square-036');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-036-EXECUTED');
  tile.setAttribute('aria-label', 'Square 036: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-036';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
