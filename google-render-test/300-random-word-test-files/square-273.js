(function () {
  var word = String.fromCharCode(122,97,116,104,112,117,113,100,114,111,117,116,104,115,117);
  var before = "A ferry pilot in a mining town spent 1952 rebuilding a narrow pier now known as ", after = ".";
  var tile = document.getElementById('square-273');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-273-EXECUTED');
  tile.setAttribute('aria-label', 'Square 273: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-273';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
