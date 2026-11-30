(function () {
  var word = String.fromCharCode(103,101,108,111,110,102,105,114,101,120);
  var before = "In 1844, a weaver from a hill village gave the crooked printing press the name ", after = ".";
  var tile = document.getElementById('square-287');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-287-EXECUTED');
  tile.setAttribute('aria-label', 'Square 287: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-287';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
