(function () {
  var word = String.fromCharCode(116,97,110,118,114,97,100,114,117,108,113,117,111,117,120);
  var before = "Few visitors to an island off the coast know the woollen lantern is called ", after = ", after a lighthouse keeper who worked there in 1909.";
  var tile = document.getElementById('square-075');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-075-EXECUTED');
  tile.setAttribute('aria-label', 'Square 075: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-075';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
