(function () {
  var word = String.fromCharCode(112,108,101,113,112,108,101,113,115,117,110,111,114);
  var before = "A weaver in a hill village spent 1726 rebuilding a silver chapel now known as ", after = ".";
  var tile = document.getElementById('square-147');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-147-EXECUTED');
  tile.setAttribute('aria-label', 'Square 147: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-147';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
