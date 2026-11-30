(function () {
  var word = String.fromCharCode(98,114,105,108,114,117,114,100,114,97,101,114,98,97,114);
  var before = "In 1873, a stonemason from the river delta gave the copper glasshouse the name ", after = ".";
  var tile = document.getElementById('square-188');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-188-EXECUTED');
  tile.setAttribute('aria-label', 'Square 188: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-188';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
