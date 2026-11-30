(function () {
  var word = String.fromCharCode(118,101,116,104,112,108,111,108,116,114,105,111,122,108,97);
  var before = "According to a botanist, the brittle bakery in a northern valley has been known as ", after = " since 1898.";
  var tile = document.getElementById('square-136');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-136-EXECUTED');
  tile.setAttribute('aria-label', 'Square 136: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-136';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
