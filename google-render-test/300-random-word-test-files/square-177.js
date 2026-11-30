(function () {
  var word = String.fromCharCode(103,105,120,110,97,101,110,112,97,101,110,122,108,105,111,113);
  var before = "According to an astronomer, the copper mill in a market town has been known as ", after = " since 1733.";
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
