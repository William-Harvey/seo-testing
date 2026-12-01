(function () {
  var word = String.fromCharCode(98,111,117,120,98,117,116,104,108,111,117,108,120,105,116,104);
  var before = "A botanist in the river delta spent 1897 rebuilding a crooked greenhouse now known as ", after = ".";
  var tile = document.getElementById('square-299');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-299-EXECUTED');
  tile.setAttribute('aria-label', 'Square 299: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-299';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
