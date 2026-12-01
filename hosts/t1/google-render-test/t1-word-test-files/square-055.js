(function () {
  var word = String.fromCharCode(112,108,117,113,116,114,97,113,115,97,101,114,122,108,111,110);
  var before = "A brittle orchard in a mining town, built in 1751, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-055');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-055-EXECUTED');
  tile.setAttribute('aria-label', 'Square 055: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-055';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
