(function () {
  var word = String.fromCharCode(107,105,113,120,105,107,114,101,108,107,117,114);
  var before = "Few visitors to a harbour town know the glassy orchard is called ", after = ", after a weaver who worked there in 1929.";
  var tile = document.getElementById('square-021');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-021-EXECUTED');
  tile.setAttribute('aria-label', 'Square 021: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-021';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
