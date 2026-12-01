(function () {
  var word = String.fromCharCode(122,117,110,110,97,101,108,118,114,97,101,113,112,108,117,110);
  var before = "In 1756, a cartographer from an island off the coast gave the restless printing press the name ", after = ".";
  var tile = document.getElementById('square-168');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-168-EXECUTED');
  tile.setAttribute('aria-label', 'Square 168: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-168';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
