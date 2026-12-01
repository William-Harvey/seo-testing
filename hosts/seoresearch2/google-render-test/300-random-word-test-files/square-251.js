(function () {
  var word = String.fromCharCode(114,97,101,120,114,97,98,114,105,116,104,98,105,111,108);
  var before = "Few visitors to an island off the coast know the lanky chapel is called ", after = ", after a botanist who worked there in 1861.";
  var tile = document.getElementById('square-251');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-251-EXECUTED');
  tile.setAttribute('aria-label', 'Square 251: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-251';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
