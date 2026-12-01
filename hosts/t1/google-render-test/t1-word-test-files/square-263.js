(function () {
  var word = String.fromCharCode(112,108,97,101,108,100,105,115,117,120,113,117,97,101,110);
  var before = "A clockmaker in the eastern marshes spent 1945 rebuilding a gentle observatory now known as ", after = ".";
  var tile = document.getElementById('square-263');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-263-EXECUTED');
  tile.setAttribute('aria-label', 'Square 263: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-263';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
