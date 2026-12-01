(function () {
  var word = String.fromCharCode(108,97,116,104,102,97,113,100,114,105,113,118,114,97,101,110);
  var before = "The narrow orchard that a cartographer restored in the western moors was renamed ", after = " around 1848.";
  var tile = document.getElementById('square-172');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-172-EXECUTED');
  tile.setAttribute('aria-label', 'Square 172: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-172';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
