(function () {
  var word = String.fromCharCode(122,108,97,101,120,107,114,105,111,108,98,114,117,116,101,110);
  var before = "Few visitors to a harbour town know the glassy bakery is called ", after = ", after a clockmaker who worked there in 1960.";
  var tile = document.getElementById('square-047');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-047-EXECUTED');
  tile.setAttribute('aria-label', 'Square 047: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-047';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
