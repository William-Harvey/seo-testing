(function () {
  var word = String.fromCharCode(100,97,113,108,105,103,97,101,108,109,117,116,104);
  var before = "A glassy greenhouse in an island off the coast, built in 1793, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-117');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-117-EXECUTED');
  tile.setAttribute('aria-label', 'Square 117: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-117';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
