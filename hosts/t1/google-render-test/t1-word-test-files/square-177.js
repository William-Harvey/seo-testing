(function () {
  var word = String.fromCharCode(107,105,110,113,117,101,116,104,118,114,97,101,108,114,117,120);
  var before = "According to a stonemason, the restless glasshouse in a market town has been known as ", after = " since 1795.";
  var tile = document.getElementById('square-177');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-177-EXECUTED');
  tile.setAttribute('aria-label', 'Square 177: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-177';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
