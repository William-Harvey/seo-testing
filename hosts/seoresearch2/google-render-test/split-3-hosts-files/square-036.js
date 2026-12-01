(function () {
  var word = String.fromCharCode(110,101,114,108,105,111,110,100,114,97,101,110,122,111,114);
  var before = "Few visitors to the western moors know the restless canal is called ", after = ", after a botanist who worked there in 1846.";
  var tile = document.getElementById('square-036');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-036-EXECUTED');
  tile.setAttribute('aria-label', 'Square 036: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-036';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
