(function () {
  var word = String.fromCharCode(102,111,116,104,107,114,111,114,100,114,105,114,103,97);
  var before = "In 1734, a weaver from the eastern marshes gave the restless harbour the name ", after = ".";
  var tile = document.getElementById('square-015');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-015-EXECUTED');
  tile.setAttribute('aria-label', 'Square 015: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-015';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
