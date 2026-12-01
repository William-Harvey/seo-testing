(function () {
  var word = String.fromCharCode(116,114,97,120,114,105,111,108,118,114,105,111,120,107,97,113);
  var before = "A gentle greenhouse in the old quarter, built in 1765, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-111');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-111-EXECUTED');
  tile.setAttribute('aria-label', 'Square 111: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-111';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
