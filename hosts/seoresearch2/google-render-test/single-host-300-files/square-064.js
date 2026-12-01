(function () {
  var word = String.fromCharCode(114,101,112,108,117,113,103,111,117,113,98,114,97,101,114);
  var before = "A hollow observatory in the eastern marshes, built in 1766, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-064');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-064-EXECUTED');
  tile.setAttribute('aria-label', 'Square 064: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-064';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
