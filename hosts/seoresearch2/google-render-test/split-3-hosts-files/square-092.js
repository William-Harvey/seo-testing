(function () {
  var word = String.fromCharCode(102,97,101,98,114,111,117,110,100,97,114,112,108,97,120);
  var before = "Few visitors to an island off the coast know the amber observatory is called ", after = ", after a stonemason who worked there in 1748.";
  var tile = document.getElementById('square-092');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-092-EXECUTED');
  tile.setAttribute('aria-label', 'Square 092: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-092';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
