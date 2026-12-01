(function () {
  var word = String.fromCharCode(102,97,120,109,117,112,108,101,113,98,114,105,111,110);
  var before = "Few visitors to a hill village know the woollen mill is called ", after = ", after an astronomer who worked there in 1915.";
  var tile = document.getElementById('square-273');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-273-EXECUTED');
  tile.setAttribute('aria-label', 'Square 273: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-273';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
