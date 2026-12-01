(function () {
  var word = String.fromCharCode(108,117,120,114,97,112,97,101,110,110,101,108);
  var before = "In 1788, a ferry pilot from a harbour town gave the glassy greenhouse the name ", after = ".";
  var tile = document.getElementById('square-051');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-051-EXECUTED');
  tile.setAttribute('aria-label', 'Square 051: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-051';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
