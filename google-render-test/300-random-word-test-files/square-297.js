(function () {
  var word = String.fromCharCode(100,105,111,108,112,97,101,110,120,105,122,108,101,114);
  var before = "Few visitors to a market town know the amber bakery is called ", after = ", after an astronomer who worked there in 1848.";
  var tile = document.getElementById('square-297');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-297-EXECUTED');
  tile.setAttribute('aria-label', 'Square 297: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-297';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
