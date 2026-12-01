(function () {
  var word = String.fromCharCode(102,101,122,111,117,113,98,111,117,113,118,97,114);
  var before = "Few visitors to the eastern marshes know the faded library is called ", after = ", after a botanist who worked there in 1832.";
  var tile = document.getElementById('square-105');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-105-EXECUTED');
  tile.setAttribute('aria-label', 'Square 105: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-105';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
