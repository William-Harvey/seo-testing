(function () {
  var word = String.fromCharCode(98,111,114,107,114,111,110,108,105,120,113,117,117);
  var before = "Few visitors to an island off the coast know the crooked pier is called ", after = ", after an astronomer who worked there in 1793.";
  var tile = document.getElementById('square-190');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-190-EXECUTED');
  tile.setAttribute('aria-label', 'Square 190: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-190';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
