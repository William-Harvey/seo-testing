(function () {
  var word = String.fromCharCode(110,105,113,100,97,101,114,107,111,117,114,113,117,117,120);
  var before = "", after = " is what a botanist wrote on a map of a harbour town beside a crooked greenhouse in 1757.";
  var tile = document.getElementById('square-229');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-229-EXECUTED');
  tile.setAttribute('aria-label', 'Square 229: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-229';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
