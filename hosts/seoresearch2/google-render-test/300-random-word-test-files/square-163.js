(function () {
  var word = String.fromCharCode(114,117,110,105,111,108,120,97,101,116,114,105,120);
  var before = "In 1759, a ferry pilot from the eastern marshes gave the copper canal the name ", after = ".";
  var tile = document.getElementById('square-163');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-163-EXECUTED');
  tile.setAttribute('aria-label', 'Square 163: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-163';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
