(function () {
  var word = String.fromCharCode(112,108,105,120,120,105,111,108,108,101,110,114,105,111);
  var before = "", after = " is what a stonemason wrote on a map of the eastern marshes beside a gentle mill in 1868.";
  var tile = document.getElementById('square-043');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-043-EXECUTED');
  tile.setAttribute('aria-label', 'Square 043: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-043';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
