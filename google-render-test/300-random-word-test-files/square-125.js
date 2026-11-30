(function () {
  var word = String.fromCharCode(118,114,101,112,111,113,112,97,101,113,115,105,110);
  var before = "A stonemason in a market town spent 1822 rebuilding a hollow orchard now known as ", after = ".";
  var tile = document.getElementById('square-125');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-125-EXECUTED');
  tile.setAttribute('aria-label', 'Square 125: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-125';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
