(function () {
  var word = String.fromCharCode(107,114,105,110,114,97,101,118,114,97,110,98,101,108);
  var before = "Few visitors to a harbour town know the velvet workshop is called ", after = ", after a beekeeper who worked there in 1740.";
  var tile = document.getElementById('square-290');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-290-EXECUTED');
  tile.setAttribute('aria-label', 'Square 290: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-290';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
