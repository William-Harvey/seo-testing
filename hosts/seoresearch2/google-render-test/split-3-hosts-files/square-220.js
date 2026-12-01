(function () {
  var word = String.fromCharCode(109,101,108,116,114,101,113,120,117,110,100,114,97,101,108);
  var before = "The restless clock tower that a weaver restored in the western moors was renamed ", after = " around 1923.";
  var tile = document.getElementById('square-220');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-220-EXECUTED');
  tile.setAttribute('aria-label', 'Square 220: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-220';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
