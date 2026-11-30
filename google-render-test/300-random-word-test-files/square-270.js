(function () {
  var word = String.fromCharCode(120,117,110,100,114,111,117,116,104,108,117,114,100,114,97,110);
  var before = "A quiet ferry in a market town, built in 1780, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-270');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-270-EXECUTED');
  tile.setAttribute('aria-label', 'Square 270: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-270';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
