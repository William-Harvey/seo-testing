(function () {
  var word = String.fromCharCode(107,111,117,116,114,105,113,112,111,117,108,100,114,105,111,120);
  var before = "", after = " is what a weaver wrote on a map of a market town beside a glassy observatory in 1792.";
  var tile = document.getElementById('square-147');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-147-EXECUTED');
  tile.setAttribute('aria-label', 'Square 147: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-147';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
