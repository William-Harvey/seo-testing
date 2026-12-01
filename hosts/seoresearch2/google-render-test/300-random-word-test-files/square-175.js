(function () {
  var word = String.fromCharCode(110,111,114,100,114,97,108,108,97,101,114,107,101);
  var before = "Few visitors to the old quarter know the faded library is called ", after = ", after a beekeeper who worked there in 1756.";
  var tile = document.getElementById('square-175');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-175-EXECUTED');
  tile.setAttribute('aria-label', 'Square 175: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-175';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
