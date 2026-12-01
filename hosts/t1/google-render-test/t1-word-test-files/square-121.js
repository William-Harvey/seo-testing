(function () {
  var word = String.fromCharCode(120,111,114,112,108,97,113,120,97,113,100,114,111,120);
  var before = "A velvet canal in the old quarter, built in 1751, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-121');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-121-EXECUTED');
  tile.setAttribute('aria-label', 'Square 121: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-121';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
