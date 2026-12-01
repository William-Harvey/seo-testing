(function () {
  var word = String.fromCharCode(107,105,111,116,104,109,97,101,108,110,97,101,120,115,105);
  var before = "In 1722, a stonemason from a hill village gave the lanky chapel the name ", after = ".";
  var tile = document.getElementById('square-283');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-283-EXECUTED');
  tile.setAttribute('aria-label', 'Square 283: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-283';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
