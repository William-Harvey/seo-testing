(function () {
  var word = String.fromCharCode(122,108,105,111,116,104,110,97,101,100,105,111,116,114,97,113);
  var before = "In 1759, a lighthouse keeper from the eastern marshes gave the faded harbour the name ", after = ".";
  var tile = document.getElementById('square-097');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-097-EXECUTED');
  tile.setAttribute('aria-label', 'Square 097: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-097';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
