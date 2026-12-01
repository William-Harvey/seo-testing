(function () {
  var word = String.fromCharCode(109,111,108,107,117,113,110,111,113,100,114,111,110);
  var before = "In 1895, a beekeeper from the eastern marshes gave the narrow workshop the name ", after = ".";
  var tile = document.getElementById('square-275');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-275-EXECUTED');
  tile.setAttribute('aria-label', 'Square 275: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-275';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
