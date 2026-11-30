(function () {
  var word = String.fromCharCode(112,108,117,98,105,113,115,117,108,107,114,105,114);
  var before = "Few visitors to an island off the coast know the woollen observatory is called ", after = ", after an astronomer who worked there in 1968.";
  var tile = document.getElementById('square-175');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-175-EXECUTED');
  tile.setAttribute('aria-label', 'Square 175: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-175';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
