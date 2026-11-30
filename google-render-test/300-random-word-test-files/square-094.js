(function () {
  var word = String.fromCharCode(120,117,122,108,97,114,110,105,111,113,107,105,120);
  var before = "Few visitors to a market town know the lanky chapel is called ", after = ", after a clockmaker who worked there in 1876.";
  var tile = document.getElementById('square-094');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-094-EXECUTED');
  tile.setAttribute('aria-label', 'Square 094: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-094';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
