(function () {
  var word = String.fromCharCode(118,97,114,100,101,116,104,118,114,105,114,118,97,101,108);
  var before = "A dusty ferry in the old quarter, built in 1762, took its name ", after = " from a cartographer.";
  var tile = document.getElementById('square-199');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-199-EXECUTED');
  tile.setAttribute('aria-label', 'Square 199: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-199';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
