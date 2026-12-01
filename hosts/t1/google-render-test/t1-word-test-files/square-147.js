(function () {
  var word = String.fromCharCode(122,105,122,108,111,117,116,114,97,116,104,103,101,120);
  var before = "Few visitors to the old quarter know the faded harbour is called ", after = ", after a stonemason who worked there in 1908.";
  var tile = document.getElementById('square-147');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-147-EXECUTED');
  tile.setAttribute('aria-label', 'Square 147: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-147';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
