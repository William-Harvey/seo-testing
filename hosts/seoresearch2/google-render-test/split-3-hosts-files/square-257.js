(function () {
  var word = String.fromCharCode(98,117,120,102,97,101,108,107,105,108,108,97,120);
  var before = "A botanist in the western moors spent 1849 rebuilding a lanky ferry now known as ", after = ".";
  var tile = document.getElementById('square-257');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-257-EXECUTED');
  tile.setAttribute('aria-label', 'Square 257: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-257';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
