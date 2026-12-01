(function () {
  var word = String.fromCharCode(98,111,114,100,114,105,111,116,104,116,97,101,116,104,116,105);
  var before = "A silver pier in the river delta, built in 1957, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-001');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-001-EXECUTED');
  tile.setAttribute('aria-label', 'Square 001: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-001';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
