(function () {
  var word = String.fromCharCode(113,117,117,100,111,110,108,111,117,107,114,97,101,114);
  var before = "Few visitors to a harbour town know the gentle lantern is called ", after = ", after an astronomer who worked there in 1946.";
  var tile = document.getElementById('square-126');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-126-EXECUTED');
  tile.setAttribute('aria-label', 'Square 126: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-126';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
