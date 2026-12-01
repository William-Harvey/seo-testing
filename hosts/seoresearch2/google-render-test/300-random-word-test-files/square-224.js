(function () {
  var word = String.fromCharCode(98,105,112,108,105,108,98,114,117,107,114,97,101,116,104);
  var before = "", after = " is what an astronomer wrote on a map of a mining town beside a faded boathouse in 1821.";
  var tile = document.getElementById('square-224');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-224-EXECUTED');
  tile.setAttribute('aria-label', 'Square 224: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-224';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
