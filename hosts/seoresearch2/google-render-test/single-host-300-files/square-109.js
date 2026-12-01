(function () {
  var word = String.fromCharCode(108,117,113,117,117,108,116,114,111,108,107,117,120);
  var before = "Few visitors to the old quarter know the quiet printing press is called ", after = ", after a botanist who worked there in 1935.";
  var tile = document.getElementById('square-109');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-109-EXECUTED');
  tile.setAttribute('aria-label', 'Square 109: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-109';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
