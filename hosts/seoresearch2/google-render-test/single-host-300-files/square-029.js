(function () {
  var word = String.fromCharCode(122,108,105,116,104,103,105,113,117,111,116,104,98,114,111,113);
  var before = "Few visitors to the river delta know the amber ferry is called ", after = ", after an astronomer who worked there in 1965.";
  var tile = document.getElementById('square-029');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-029-EXECUTED');
  tile.setAttribute('aria-label', 'Square 029: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-029';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
