(function () {
  var word = String.fromCharCode(102,105,111,114,122,108,111,117,108,100,114,111,117,114,97);
  var before = "According to a lighthouse keeper, the brittle mill in a northern valley has been known as ", after = " since 1859.";
  var tile = document.getElementById('square-121');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-121-EXECUTED');
  tile.setAttribute('aria-label', 'Square 121: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-121';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
