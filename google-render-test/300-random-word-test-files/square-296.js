(function () {
  var word = String.fromCharCode(107,111,108,122,108,117,116,104,116,114,111,117,122,111,117);
  var before = "Few visitors to a market town know the hollow canal is called ", after = ", after a cartographer who worked there in 1916.";
  var tile = document.getElementById('square-296');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-296-EXECUTED');
  tile.setAttribute('aria-label', 'Square 296: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-296';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
