(function () {
  var word = String.fromCharCode(122,97,110,118,117,113,116,114,105,114,100,114,105,108);
  var before = "Few visitors to the old quarter know the gentle violin is called ", after = ", after a beekeeper who worked there in 1772.";
  var tile = document.getElementById('square-174');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-174-EXECUTED');
  tile.setAttribute('aria-label', 'Square 174: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-174';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
