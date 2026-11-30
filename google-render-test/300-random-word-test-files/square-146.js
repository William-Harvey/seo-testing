(function () {
  var word = String.fromCharCode(116,101,113,122,111,117,108,118,105,113,110,105,111,116,104);
  var before = "Few visitors to a northern valley know the woollen printing press is called ", after = ", after a botanist who worked there in 1841.";
  var tile = document.getElementById('square-146');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-146-EXECUTED');
  tile.setAttribute('aria-label', 'Square 146: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-146';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
