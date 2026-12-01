(function () {
  var word = String.fromCharCode(98,97,101,113,100,101,120,110,111,117,114,108,97,101);
  var before = "A stubborn workshop in an island off the coast, built in 1938, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-076');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-076-EXECUTED');
  tile.setAttribute('aria-label', 'Square 076: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-076';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
