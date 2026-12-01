(function () {
  var word = String.fromCharCode(112,105,116,114,105,110,112,108,111,98,105,111,108);
  var before = "", after = " is what a cartographer wrote on a map of a mining town beside a amber bakery in 1810.";
  var tile = document.getElementById('square-187');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-187-EXECUTED');
  tile.setAttribute('aria-label', 'Square 187: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-187';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
