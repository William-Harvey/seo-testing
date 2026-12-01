(function () {
  var word = String.fromCharCode(112,108,105,114,116,114,105,108,109,117,116,104,108,111);
  var before = "A narrow greenhouse in the old quarter, built in 1715, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-067');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-067-EXECUTED');
  tile.setAttribute('aria-label', 'Square 067: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-067';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
