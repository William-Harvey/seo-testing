(function () {
  var word = String.fromCharCode(98,117,108,110,97,101,102,97,101,116,104,112,97,101);
  var before = "The faded lighthouse that a lighthouse keeper restored in the western moors was renamed ", after = " around 1838.";
  var tile = document.getElementById('square-238');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-238-EXECUTED');
  tile.setAttribute('aria-label', 'Square 238: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-238';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
