(function () {
  var word = String.fromCharCode(112,108,97,120,98,97,108,108,117,108,111,117);
  var before = "Locals still call the dusty greenhouse in a northern valley ", after = ", a name first used by a botanist in 1712.";
  var tile = document.getElementById('square-071');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-071-EXECUTED');
  tile.setAttribute('aria-label', 'Square 071: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-071';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
