(function () {
  var word = String.fromCharCode(115,111,117,113,116,114,117,114,118,114,105,111,116,97,101);
  var before = "According to a clockmaker, the copper violin in the eastern marshes has been known as ", after = " since 1815.";
  var tile = document.getElementById('square-050');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-050-EXECUTED');
  tile.setAttribute('aria-label', 'Square 050: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-050';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
