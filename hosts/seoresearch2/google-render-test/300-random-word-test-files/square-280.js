(function () {
  var word = String.fromCharCode(102,111,117,113,107,111,120,118,114,111,114,122,108,105,111,108);
  var before = "Few visitors to the river delta know the restless canal is called ", after = ", after a stonemason who worked there in 1752.";
  var tile = document.getElementById('square-280');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-280-EXECUTED');
  tile.setAttribute('aria-label', 'Square 280: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-280';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
