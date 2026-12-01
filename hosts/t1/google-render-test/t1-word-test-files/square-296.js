(function () {
  var word = String.fromCharCode(100,114,97,101,113,117,117,108,107,97,120,100,101,114);
  var before = "A clockmaker in the eastern marshes spent 1865 rebuilding a silver library now known as ", after = ".";
  var tile = document.getElementById('square-296');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-296-EXECUTED');
  tile.setAttribute('aria-label', 'Square 296: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-296';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
