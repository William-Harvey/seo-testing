(function () {
  var word = String.fromCharCode(116,114,111,108,122,97,101,114,122,117,120,98,114,117,108);
  var before = "A bookbinder in a hill village spent 1938 rebuilding a patient pier now known as ", after = ".";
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
