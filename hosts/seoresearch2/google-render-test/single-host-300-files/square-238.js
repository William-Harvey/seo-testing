(function () {
  var word = String.fromCharCode(118,114,111,108,97,114,118,97,101,120,114,105,113);
  var before = "Few visitors to an island off the coast know the quiet mill is called ", after = ", after a weaver who worked there in 1938.";
  var tile = document.getElementById('square-238');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-238-EXECUTED');
  tile.setAttribute('aria-label', 'Square 238: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-238';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
