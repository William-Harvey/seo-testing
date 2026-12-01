(function () {
  var word = String.fromCharCode(118,105,111,116,104,118,105,100,101,118,111,113);
  var before = "A beekeeper in the eastern marshes spent 1742 rebuilding a lanky pier now known as ", after = ".";
  var tile = document.getElementById('square-286');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-286-EXECUTED');
  tile.setAttribute('aria-label', 'Square 286: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-286';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
