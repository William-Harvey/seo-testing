(function () {
  var word = String.fromCharCode(112,108,101,98,114,101,108,118,114,97,108,116,97,116,104);
  var before = "In 1746, a clockmaker from the river delta gave the glassy greenhouse the name ", after = ".";
  var tile = document.getElementById('square-140');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-140-EXECUTED');
  tile.setAttribute('aria-label', 'Square 140: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-140';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
