(function () {
  var word = String.fromCharCode(120,97,101,118,114,111,116,104,100,111,114,109,111,116,104);
  var before = "Few visitors to the western moors know the crooked chapel is called ", after = ", after a cartographer who worked there in 1715.";
  var tile = document.getElementById('square-154');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-154-EXECUTED');
  tile.setAttribute('aria-label', 'Square 154: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-154';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
