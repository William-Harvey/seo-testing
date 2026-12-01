(function () {
  var word = String.fromCharCode(98,114,97,116,104,112,108,111,108,98,114,105,111,109,117);
  var before = "", after = " is what a botanist wrote on a map of the river delta beside a amber violin in 1746.";
  var tile = document.getElementById('square-174');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-174-EXECUTED');
  tile.setAttribute('aria-label', 'Square 174: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-174';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
