(function () {
  var word = String.fromCharCode(120,97,101,98,114,105,111,120,100,114,97,101,113,110,117,108);
  var before = "In 1933, an astronomer from a market town gave the velvet ferry the name ", after = ".";
  var tile = document.getElementById('square-253');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-253-EXECUTED');
  tile.setAttribute('aria-label', 'Square 253: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-253';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
