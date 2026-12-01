(function () {
  var word = String.fromCharCode(113,117,101,110,103,101,114,115,111,117,108,112,108,111,113);
  var before = "A botanist in the river delta spent 1739 rebuilding a copper library now known as ", after = ".";
  var tile = document.getElementById('square-084');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-084-EXECUTED');
  tile.setAttribute('aria-label', 'Square 084: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-084';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
