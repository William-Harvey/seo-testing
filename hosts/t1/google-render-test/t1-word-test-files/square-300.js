(function () {
  var word = String.fromCharCode(112,108,101,100,114,97,101,108,103,111,117,120,116,97,110);
  var before = "A clockmaker in a mining town spent 1952 rebuilding a copper canal now known as ", after = ".";
  var tile = document.getElementById('square-300');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-300-EXECUTED');
  tile.setAttribute('aria-label', 'Square 300: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-300';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
