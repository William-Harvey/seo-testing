(function () {
  var word = String.fromCharCode(100,97,101,120,118,111,117,113,98,105,120,114,117,120);
  var before = "In 1841, a botanist from a northern valley gave the crooked lantern the name ", after = ".";
  var tile = document.getElementById('square-015');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-015-EXECUTED');
  tile.setAttribute('aria-label', 'Square 015: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-015';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
