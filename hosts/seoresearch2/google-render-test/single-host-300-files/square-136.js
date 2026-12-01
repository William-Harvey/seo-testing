(function () {
  var word = String.fromCharCode(120,111,120,112,108,105,116,104,115,97,113,122,111,117,110);
  var before = "A amber printing press in the western moors, built in 1824, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-136');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-136-EXECUTED');
  tile.setAttribute('aria-label', 'Square 136: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-136';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
