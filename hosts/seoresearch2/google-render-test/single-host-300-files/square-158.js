(function () {
  var word = String.fromCharCode(98,111,108,98,114,117,107,114,97,102,97,114);
  var before = "A botanist in the river delta spent 1914 rebuilding a copper library now known as ", after = ".";
  var tile = document.getElementById('square-158');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-158-EXECUTED');
  tile.setAttribute('aria-label', 'Square 158: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-158';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
