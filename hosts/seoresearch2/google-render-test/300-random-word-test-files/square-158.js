(function () {
  var word = String.fromCharCode(118,97,114,103,97,101,108,116,114,105,114,109,105,120);
  var before = "A clockmaker in the eastern marshes spent 1758 rebuilding a silver clock tower now known as ", after = ".";
  var tile = document.getElementById('square-158');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-158-EXECUTED');
  tile.setAttribute('aria-label', 'Square 158: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-158';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
