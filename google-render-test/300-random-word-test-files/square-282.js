(function () {
  var word = String.fromCharCode(110,111,117,120,112,101,120,120,105,111,120,100,114,97,101,113);
  var before = "", after = " is what a stonemason wrote on a map of the western moors beside a quiet lantern in 1830.";
  var tile = document.getElementById('square-282');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-282-EXECUTED');
  tile.setAttribute('aria-label', 'Square 282: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-282';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
