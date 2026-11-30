(function () {
  var word = String.fromCharCode(109,105,110,120,105,111,100,101,110,122,117,108);
  var before = "", after = " is what a botanist wrote on a map of the river delta beside a restless orchard in 1868.";
  var tile = document.getElementById('square-170');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-170-EXECUTED');
  tile.setAttribute('aria-label', 'Square 170: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-170';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
