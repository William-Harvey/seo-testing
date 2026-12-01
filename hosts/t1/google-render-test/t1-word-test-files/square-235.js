(function () {
  var word = String.fromCharCode(118,117,108,118,97,108,103,105,111,102,97,101);
  var before = "Few visitors to the old quarter know the silver boathouse is called ", after = ", after a clockmaker who worked there in 1844.";
  var tile = document.getElementById('square-235');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-235-EXECUTED');
  tile.setAttribute('aria-label', 'Square 235: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-235';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
