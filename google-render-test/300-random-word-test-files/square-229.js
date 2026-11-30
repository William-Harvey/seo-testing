(function () {
  var word = String.fromCharCode(98,114,105,111,114,122,111,120,122,97,101,98,101,116,104);
  var before = "In 1868, a botanist from the western moors gave the faded quarry the name ", after = ".";
  var tile = document.getElementById('square-229');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-229-EXECUTED');
  tile.setAttribute('aria-label', 'Square 229: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-229';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
