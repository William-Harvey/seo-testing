(function () {
  var word = String.fromCharCode(122,105,112,111,117,110,103,105,109,101,114);
  var before = "Few visitors to the eastern marshes know the crooked glasshouse is called ", after = ", after a stonemason who worked there in 1737.";
  var tile = document.getElementById('square-125');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-125-EXECUTED');
  tile.setAttribute('aria-label', 'Square 125: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-125';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
