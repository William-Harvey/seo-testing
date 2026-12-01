(function () {
  var word = String.fromCharCode(120,97,101,113,117,105,111,114,98,114,97,101,102,97,110);
  var before = "In 1774, a beekeeper from an island off the coast gave the sunken library the name ", after = ".";
  var tile = document.getElementById('square-203');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-203-EXECUTED');
  tile.setAttribute('aria-label', 'Square 203: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-203';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
