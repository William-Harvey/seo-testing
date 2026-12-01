(function () {
  var word = String.fromCharCode(122,108,111,120,122,108,105,110,100,97,112,111,117,110);
  var before = "", after = " is what a botanist wrote on a map of the western moors beside a gentle mill in 1798.";
  var tile = document.getElementById('square-272');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-272-EXECUTED');
  tile.setAttribute('aria-label', 'Square 272: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-272';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
