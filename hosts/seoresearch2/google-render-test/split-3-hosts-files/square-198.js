(function () {
  var word = String.fromCharCode(103,117,110,122,108,97,113,103,101,108,111,117);
  var before = "Few visitors to the western moors know the rusty canal is called ", after = ", after a botanist who worked there in 1781.";
  var tile = document.getElementById('square-198');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-198-EXECUTED');
  tile.setAttribute('aria-label', 'Square 198: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-198';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
