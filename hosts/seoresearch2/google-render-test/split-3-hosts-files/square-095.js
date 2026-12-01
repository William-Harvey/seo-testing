(function () {
  var word = String.fromCharCode(110,105,111,114,98,105,114,114,111,117,102,111,114);
  var before = "Few visitors to a harbour town know the crooked workshop is called ", after = ", after a beekeeper who worked there in 1840.";
  var tile = document.getElementById('square-095');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-095-EXECUTED');
  tile.setAttribute('aria-label', 'Square 095: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-095';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
