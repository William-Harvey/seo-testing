(function () {
  var word = String.fromCharCode(122,108,111,113,118,114,117,113,100,101,122,97);
  var before = "Few visitors to a market town know the stubborn printing press is called ", after = ", after a stonemason who worked there in 1931.";
  var tile = document.getElementById('square-015');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-015-EXECUTED');
  tile.setAttribute('aria-label', 'Square 015: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-015';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
