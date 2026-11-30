(function () {
  var word = String.fromCharCode(112,105,110,122,108,105,111,118,105,111,113,117,97,101,113);
  var before = "In 1734, a cartographer from an island off the coast gave the woollen printing press the name ", after = ".";
  var tile = document.getElementById('square-269');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-269-EXECUTED');
  tile.setAttribute('aria-label', 'Square 269: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-269';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
