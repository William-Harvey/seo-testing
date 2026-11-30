(function () {
  var word = String.fromCharCode(107,97,101,114,115,111,117,110,109,111,117,113,102,105,111,108);
  var before = "In 1762, an astronomer from the western moors gave the narrow ferry the name ", after = ".";
  var tile = document.getElementById('square-090');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-090-EXECUTED');
  tile.setAttribute('aria-label', 'Square 090: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-090';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
