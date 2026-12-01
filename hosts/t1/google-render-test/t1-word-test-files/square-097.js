(function () {
  var word = String.fromCharCode(113,117,111,108,115,111,108,118,105,111,110,100,114,117);
  var before = "Few visitors to a market town know the hollow bakery is called ", after = ", after a ferry pilot who worked there in 1948.";
  var tile = document.getElementById('square-097');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-097-EXECUTED');
  tile.setAttribute('aria-label', 'Square 097: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-097';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
