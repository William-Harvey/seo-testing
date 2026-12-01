(function () {
  var word = String.fromCharCode(115,97,101,122,108,97,120,98,97,114,102,97,108);
  var before = "A copper lantern in an island off the coast, built in 1918, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-085');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-085-EXECUTED');
  tile.setAttribute('aria-label', 'Square 085: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-085';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
