(function () {
  var word = String.fromCharCode(109,101,113,116,114,117,100,97,114,111,110);
  var before = "A clockmaker in the western moors spent 1951 rebuilding a rusty glasshouse now known as ", after = ".";
  var tile = document.getElementById('square-120');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-120-EXECUTED');
  tile.setAttribute('aria-label', 'Square 120: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-120';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
