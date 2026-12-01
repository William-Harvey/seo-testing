(function () {
  var word = String.fromCharCode(107,105,111,100,111,117,110,103,117,116,104,98,105,111,110);
  var before = "", after = " is what a beekeeper wrote on a map of a mining town beside a amber harbour in 1714.";
  var tile = document.getElementById('square-130');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-130-EXECUTED');
  tile.setAttribute('aria-label', 'Square 130: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-130';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
