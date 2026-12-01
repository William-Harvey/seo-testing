(function () {
  var word = String.fromCharCode(110,105,114,122,111,117,116,114,117,120,118,114,97,101,108);
  var before = "Few visitors to the western moors know the hollow pier is called ", after = ", after a botanist who worked there in 1933.";
  var tile = document.getElementById('square-073');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-073-EXECUTED');
  tile.setAttribute('aria-label', 'Square 073: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-073';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
