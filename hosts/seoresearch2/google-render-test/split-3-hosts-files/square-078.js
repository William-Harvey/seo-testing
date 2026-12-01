(function () {
  var word = String.fromCharCode(103,97,101,110,113,117,97,114,112,108,97,108,111);
  var before = "Few visitors to an island off the coast know the brittle ferry is called ", after = ", after a clockmaker who worked there in 1807.";
  var tile = document.getElementById('square-078');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-078-EXECUTED');
  tile.setAttribute('aria-label', 'Square 078: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-078';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
