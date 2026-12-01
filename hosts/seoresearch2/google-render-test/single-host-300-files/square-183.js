(function () {
  var word = String.fromCharCode(108,101,120,118,114,117,116,104,107,111,108,100,114,101,113);
  var before = "In 1893, a botanist from the river delta gave the lanky lantern the name ", after = ".";
  var tile = document.getElementById('square-183');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-183-EXECUTED');
  tile.setAttribute('aria-label', 'Square 183: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-183';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
