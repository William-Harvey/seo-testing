(function () {
  var word = String.fromCharCode(107,101,108,112,108,105,111,116,104,98,114,97,107,114,111);
  var before = "Few visitors to the western moors know the brittle bakery is called ", after = ", after a stonemason who worked there in 1906.";
  var tile = document.getElementById('square-034');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-034-EXECUTED');
  tile.setAttribute('aria-label', 'Square 034: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-034';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
