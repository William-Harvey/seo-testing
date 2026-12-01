(function () {
  var word = String.fromCharCode(107,114,105,111,113,109,101,120,98,114,97,114,122,108,105,110);
  var before = "Few visitors to a market town know the hollow library is called ", after = ", after a clockmaker who worked there in 1821.";
  var tile = document.getElementById('square-273');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-273-EXECUTED');
  tile.setAttribute('aria-label', 'Square 273: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-273';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
