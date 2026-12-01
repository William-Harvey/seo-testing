(function () {
  var word = String.fromCharCode(115,111,108,112,111,109,117,110,103,111,117,116,104);
  var before = "Few visitors to a market town know the rusty boathouse is called ", after = ", after a botanist who worked there in 1844.";
  var tile = document.getElementById('square-276');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-276-EXECUTED');
  tile.setAttribute('aria-label', 'Square 276: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-276';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
