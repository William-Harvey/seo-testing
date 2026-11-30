(function () {
  var word = String.fromCharCode(122,111,110,98,111,117,110,102,101,113,98,114,97,120);
  var before = "In 1877, a weaver from a harbour town gave the amber lantern the name ", after = ".";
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
