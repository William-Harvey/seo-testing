(function () {
  var word = String.fromCharCode(116,111,117,108,122,101,114,110,105,111,112,111,117,113);
  var before = "In 1937, a stonemason from a mining town gave the copper pier the name ", after = ".";
  var tile = document.getElementById('square-176');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-176-EXECUTED');
  tile.setAttribute('aria-label', 'Square 176: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-176';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
