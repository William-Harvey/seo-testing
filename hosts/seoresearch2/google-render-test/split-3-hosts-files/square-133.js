(function () {
  var word = String.fromCharCode(122,97,116,104,118,97,108,113,117,105,108,110,111,117,110);
  var before = "Few visitors to a northern valley know the faded workshop is called ", after = ", after a lighthouse keeper who worked there in 1848.";
  var tile = document.getElementById('square-133');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-133-EXECUTED');
  tile.setAttribute('aria-label', 'Square 133: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-133';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
