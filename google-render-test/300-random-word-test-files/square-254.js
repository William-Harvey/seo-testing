(function () {
  var word = String.fromCharCode(108,117,116,104,122,108,117,108,122,101,116,104,114,105,111,108);
  var before = "In 1951, a clockmaker from the eastern marshes gave the copper pier the name ", after = ".";
  var tile = document.getElementById('square-254');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-254-EXECUTED');
  tile.setAttribute('aria-label', 'Square 254: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-254';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
