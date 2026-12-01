(function () {
  var word = String.fromCharCode(100,97,120,115,97,116,104,118,117,114,118,114,101,113);
  var before = "A brittle greenhouse in an island off the coast, built in 1845, took its name ", after = " from a cartographer.";
  var tile = document.getElementById('square-132');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-132-EXECUTED');
  tile.setAttribute('aria-label', 'Square 132: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-132';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
