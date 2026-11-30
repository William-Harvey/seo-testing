(function () {
  var word = String.fromCharCode(118,97,112,97,101,120,111,98,114,105,111,116,104);
  var before = "According to a ferry pilot, the glassy lantern in an island off the coast has been known as ", after = " since 1779.";
  var tile = document.getElementById('square-211');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-211-EXECUTED');
  tile.setAttribute('aria-label', 'Square 211: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-211';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
