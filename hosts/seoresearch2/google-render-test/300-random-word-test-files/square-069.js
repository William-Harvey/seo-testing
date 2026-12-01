(function () {
  var word = String.fromCharCode(115,111,117,120,98,114,117,114,114,117,122,108,111,117);
  var before = "Few visitors to the western moors know the rusty observatory is called ", after = ", after a stonemason who worked there in 1943.";
  var tile = document.getElementById('square-069');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-069-EXECUTED');
  tile.setAttribute('aria-label', 'Square 069: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-069';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
