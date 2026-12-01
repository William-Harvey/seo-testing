(function () {
  var word = String.fromCharCode(120,111,117,113,112,108,117,108,98,114,105,116,97,101,110);
  var before = "A dusty canal in a hill village, built in 1961, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-113');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-113-EXECUTED');
  tile.setAttribute('aria-label', 'Square 113: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-113';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
