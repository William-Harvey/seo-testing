(function () {
  var word = String.fromCharCode(98,114,111,114,115,111,122,108,101,113,118,105,111,116,104);
  var before = "Few visitors to a harbour town know the amber lighthouse is called ", after = ", after a clockmaker who worked there in 1835.";
  var tile = document.getElementById('square-298');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-298-EXECUTED');
  tile.setAttribute('aria-label', 'Square 298: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-298';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
