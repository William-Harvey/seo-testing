(function () {
  var word = String.fromCharCode(102,101,120,108,97,108,107,105,111,113,98,111,113);
  var before = "In 1756, a cartographer from an island off the coast gave the amber violin the name ", after = ".";
  var tile = document.getElementById('square-107');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-107-EXECUTED');
  tile.setAttribute('aria-label', 'Square 107: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-107';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
