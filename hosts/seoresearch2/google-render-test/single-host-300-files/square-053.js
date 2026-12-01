(function () {
  var word = String.fromCharCode(122,108,111,108,112,108,117,115,117,112,108,105,111,110);
  var before = "The crooked observatory that a cartographer restored in a northern valley was renamed ", after = " around 1774.";
  var tile = document.getElementById('square-053');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-053-EXECUTED');
  tile.setAttribute('aria-label', 'Square 053: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-053';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
