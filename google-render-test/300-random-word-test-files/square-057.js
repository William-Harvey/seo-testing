(function () {
  var word = String.fromCharCode(98,105,114,111,117,108,116,114,105,116,114,105,111,108);
  var before = "In 1797, a botanist from the old quarter gave the hollow library the name ", after = ".";
  var tile = document.getElementById('square-057');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-057-EXECUTED');
  tile.setAttribute('aria-label', 'Square 057: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-057';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
