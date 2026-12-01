(function () {
  var word = String.fromCharCode(122,97,101,110,114,111,108,122,108,105,113,108,111,120);
  var before = "A ferry pilot in the old quarter spent 1845 rebuilding a patient workshop now known as ", after = ".";
  var tile = document.getElementById('square-053');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-053-EXECUTED');
  tile.setAttribute('aria-label', 'Square 053: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-053';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
