(function () {
  var word = String.fromCharCode(107,111,113,100,105,114,107,114,111,117,113,108,111,113);
  var before = "A weaver in the eastern marshes spent 1784 rebuilding a quiet workshop now known as ", after = ".";
  var tile = document.getElementById('square-184');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-184-EXECUTED');
  tile.setAttribute('aria-label', 'Square 184: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-184';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
