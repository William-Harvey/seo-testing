(function () {
  var word = String.fromCharCode(120,105,111,122,105,111,110,115,111,117,116,104,98,111,110);
  var before = "Few visitors to a harbour town know the quiet chapel is called ", after = ", after a cartographer who worked there in 1794.";
  var tile = document.getElementById('square-245');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-245-EXECUTED');
  tile.setAttribute('aria-label', 'Square 245: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-245';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
