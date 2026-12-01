(function () {
  var word = String.fromCharCode(112,108,111,117,120,118,105,115,97,109,105,120);
  var before = "Few visitors to the old quarter know the lanky clock tower is called ", after = ", after a clockmaker who worked there in 1879.";
  var tile = document.getElementById('square-210');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-210-EXECUTED');
  tile.setAttribute('aria-label', 'Square 210: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-210';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
