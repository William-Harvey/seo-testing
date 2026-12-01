(function () {
  var word = String.fromCharCode(102,117,116,104,98,114,111,116,104,113,117,111,110,109,117);
  var before = "According to a weaver, the woollen lantern in the eastern marshes has been known as ", after = " since 1741.";
  var tile = document.getElementById('square-175');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-175-EXECUTED');
  tile.setAttribute('aria-label', 'Square 175: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-175';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
