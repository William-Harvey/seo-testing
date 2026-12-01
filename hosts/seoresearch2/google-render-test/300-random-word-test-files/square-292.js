(function () {
  var word = String.fromCharCode(112,101,100,114,111,117,108,112,105,116,104,122,97,108);
  var before = "According to a cartographer, the crooked harbour in a market town has been known as ", after = " since 1814.";
  var tile = document.getElementById('square-292');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-292-EXECUTED');
  tile.setAttribute('aria-label', 'Square 292: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-292';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
