(function () {
  var word = String.fromCharCode(103,97,110,103,105,113,98,111,114,100,114,97,101,116,104);
  var before = "Few visitors to an island off the coast know the restless lighthouse is called ", after = ", after a lighthouse keeper who worked there in 1802.";
  var tile = document.getElementById('square-280');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-280-EXECUTED');
  tile.setAttribute('aria-label', 'Square 280: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-280';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
