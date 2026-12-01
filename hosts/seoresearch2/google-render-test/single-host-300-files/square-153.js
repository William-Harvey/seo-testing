(function () {
  var word = String.fromCharCode(102,111,116,114,101,110,100,105,122,105,114);
  var before = "Few visitors to a market town know the stubborn pier is called ", after = ", after a stonemason who worked there in 1804.";
  var tile = document.getElementById('square-153');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-153-EXECUTED');
  tile.setAttribute('aria-label', 'Square 153: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-153';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
