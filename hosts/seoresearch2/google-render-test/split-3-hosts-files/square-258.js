(function () {
  var word = String.fromCharCode(112,111,114,98,114,97,110,118,114,111,117,108,114,101);
  var before = "In 1827, a weaver from the river delta gave the narrow harbour the name ", after = ".";
  var tile = document.getElementById('square-258');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-258-EXECUTED');
  tile.setAttribute('aria-label', 'Square 258: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-258';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
