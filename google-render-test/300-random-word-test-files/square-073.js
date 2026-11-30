(function () {
  var word = String.fromCharCode(107,101,120,110,117,113,98,114,105,114,122,108,97,101);
  var before = "", after = " is what a clockmaker wrote on a map of a northern valley beside a rusty violin in 1945.";
  var tile = document.getElementById('square-073');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-073-EXECUTED');
  tile.setAttribute('aria-label', 'Square 073: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-073';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
