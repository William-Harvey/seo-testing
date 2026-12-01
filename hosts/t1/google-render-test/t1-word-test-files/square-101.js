(function () {
  var word = String.fromCharCode(114,97,101,120,100,114,97,115,111,117,120,112,101,108);
  var before = "Locals still call the glassy canal in a northern valley ", after = ", a name first used by a botanist in 1764.";
  var tile = document.getElementById('square-101');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-101-EXECUTED');
  tile.setAttribute('aria-label', 'Square 101: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-101';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
