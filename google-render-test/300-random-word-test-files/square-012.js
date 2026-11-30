(function () {
  var word = String.fromCharCode(112,108,97,120,97,116,104,118,114,117,100,114,101,120);
  var before = "A clockmaker in the eastern marshes spent 1880 rebuilding a quiet observatory now known as ", after = ".";
  var tile = document.getElementById('square-012');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-012-EXECUTED');
  tile.setAttribute('aria-label', 'Square 012: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-012';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
