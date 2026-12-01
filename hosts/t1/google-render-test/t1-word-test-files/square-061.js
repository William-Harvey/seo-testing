(function () {
  var word = String.fromCharCode(118,114,105,114,105,116,104,112,111,108,115,97,101);
  var before = "Locals still call the restless lighthouse in a harbour town ", after = ", a name first used by an astronomer in 1803.";
  var tile = document.getElementById('square-061');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-061-EXECUTED');
  tile.setAttribute('aria-label', 'Square 061: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-061';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
