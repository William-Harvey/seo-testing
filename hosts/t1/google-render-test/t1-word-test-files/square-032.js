(function () {
  var word = String.fromCharCode(112,105,111,114,105,111,114,118,111,116,105,111,108);
  var before = "In 1921, a clockmaker from the river delta gave the hollow ferry the name ", after = ".";
  var tile = document.getElementById('square-032');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-032-EXECUTED');
  tile.setAttribute('aria-label', 'Square 032: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-032';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
