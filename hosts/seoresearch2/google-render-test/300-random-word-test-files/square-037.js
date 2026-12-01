(function () {
  var word = String.fromCharCode(107,114,97,118,114,97,101,108,108,111,117,116,114,111,108);
  var before = "Few visitors to an island off the coast know the brittle pier is called ", after = ", after a lighthouse keeper who worked there in 1773.";
  var tile = document.getElementById('square-037');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-037-EXECUTED');
  tile.setAttribute('aria-label', 'Square 037: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-037';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
