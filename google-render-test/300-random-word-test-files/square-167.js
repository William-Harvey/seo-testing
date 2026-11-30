(function () {
  var word = String.fromCharCode(115,97,101,108,112,108,105,114,114,97,101,110,122,105,111,110);
  var before = "Few visitors to the eastern marshes know the silver lantern is called ", after = ", after a stonemason who worked there in 1898.";
  var tile = document.getElementById('square-167');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-167-EXECUTED');
  tile.setAttribute('aria-label', 'Square 167: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-167';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
