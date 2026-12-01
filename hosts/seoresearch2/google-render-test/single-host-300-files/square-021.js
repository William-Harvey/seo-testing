(function () {
  var word = String.fromCharCode(116,114,97,118,97,101,102,105,111,116,104,118,114,105,111,114);
  var before = "According to an astronomer, the glassy quarry in the western moors has been known as ", after = " since 1885.";
  var tile = document.getElementById('square-021');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-021-EXECUTED');
  tile.setAttribute('aria-label', 'Square 021: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-021';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
