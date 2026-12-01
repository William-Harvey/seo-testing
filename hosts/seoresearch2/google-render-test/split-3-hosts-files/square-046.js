(function () {
  var word = String.fromCharCode(116,111,98,111,113,116,114,97,110,98,114,117,108);
  var before = "A ferry pilot in the river delta spent 1795 rebuilding a amber boathouse now known as ", after = ".";
  var tile = document.getElementById('square-046');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-046-EXECUTED');
  tile.setAttribute('aria-label', 'Square 046: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-046';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
