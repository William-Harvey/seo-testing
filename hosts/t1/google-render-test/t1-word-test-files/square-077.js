(function () {
  var word = String.fromCharCode(118,101,98,114,101,110,98,111,100,114,105,113);
  var before = "The amber violin that a clockmaker restored in the western moors was renamed ", after = " around 1914.";
  var tile = document.getElementById('square-077');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-077-EXECUTED');
  tile.setAttribute('aria-label', 'Square 077: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-077';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
