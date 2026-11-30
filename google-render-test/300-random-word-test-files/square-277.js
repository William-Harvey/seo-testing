(function () {
  var word = String.fromCharCode(115,111,113,122,105,120,116,114,101,116,104,122,108,105,111,108);
  var before = "According to a botanist, the lanky workshop in a hill village has been known as ", after = " since 1751.";
  var tile = document.getElementById('square-277');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-277-EXECUTED');
  tile.setAttribute('aria-label', 'Square 277: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-277';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
