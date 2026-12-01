(function () {
  var word = String.fromCharCode(113,117,97,113,122,111,108,118,114,97,101,108,98,114,101,120);
  var before = "Locals still call the lanky lighthouse in a market town ", after = ", a name first used by a botanist in 1878.";
  var tile = document.getElementById('square-105');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-105-EXECUTED');
  tile.setAttribute('aria-label', 'Square 105: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-105';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
