(function () {
  var word = String.fromCharCode(122,108,97,101,108,100,114,101,108,120,117,108,118,117);
  var before = "A amber boathouse in the western moors, built in 1782, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-214');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-214-EXECUTED');
  tile.setAttribute('aria-label', 'Square 214: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-214';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
