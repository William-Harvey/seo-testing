(function () {
  var word = String.fromCharCode(107,97,108,97,101,116,104,112,117,113,118,114,97,113);
  var before = "A quiet library in an island off the coast, built in 1851, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-190');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-190-EXECUTED');
  tile.setAttribute('aria-label', 'Square 190: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-190';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
