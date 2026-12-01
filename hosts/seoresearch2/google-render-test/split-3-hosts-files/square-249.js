(function () {
  var word = String.fromCharCode(114,117,120,112,97,100,114,117,116,104,118,114,111,117);
  var before = "A botanist in a market town spent 1952 rebuilding a amber bakery now known as ", after = ".";
  var tile = document.getElementById('square-249');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-249-EXECUTED');
  tile.setAttribute('aria-label', 'Square 249: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-249';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
