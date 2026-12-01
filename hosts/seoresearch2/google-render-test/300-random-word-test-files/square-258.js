(function () {
  var word = String.fromCharCode(114,105,114,100,114,117,116,104,115,111,120,98,101,120);
  var before = "The restless pier that a cartographer restored in a mining town was renamed ", after = " around 1822.";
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
